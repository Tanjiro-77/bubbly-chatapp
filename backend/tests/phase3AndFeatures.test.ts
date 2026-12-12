import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

import Conversation from "../modals/Conversation";
import Message from "../modals/Message";
import User from "../modals/User";
import Story from "../modals/Story";
import Report from "../modals/Report";
import { registerChatEvents } from "../socket/chatEvents";
import { registerAppEvents } from "../socket/appEvents";
import { clearRateLimitsForTesting } from "../utils/rateLimit";

function mockQuery(doc: any) {
    const q: any = {
        select: () => q,
        populate: () => q,
        sort: () => q,
        limit: () => q,
        lean: async () => doc,
        then: (resolve: any, reject: any) => Promise.resolve(doc).then(resolve, reject),
    };
    return q;
}

class MockSocket {
    public id = "sock-phase7-1";
    public data: Record<string, any> = {};
    public emitted: Array<{ event: string; payload: any }> = [];
    public roomEmitted: Array<{ room: string; event: string; payload: any }> = [];
    private handlers = new Map<string, Array<(payload?: any) => Promise<void> | void>>();

    on(event: string, handler: (payload?: any) => Promise<void> | void) {
        const list = this.handlers.get(event) || [];
        list.push(handler);
        this.handlers.set(event, list);
        return this;
    }

    emit(event: string, payload?: any) {
        this.emitted.push({ event, payload });
        return true;
    }

    to(room: string) {
        return {
            emit: (event: string, payload?: any) => {
                this.roomEmitted.push({ room, event, payload });
                return true;
            },
        };
    }

    async trigger(event: string, payload?: any) {
        const list = this.handlers.get(event) || [];
        for (const fn of list) {
            await fn(payload);
        }
    }
}

function createMockIo() {
    const roomEmits: Array<{ room: string; event: string; payload: any }> = [];
    const io: any = {
        to(room: string) {
            return {
                emit: (event: string, payload?: any) => {
                    roomEmits.push({ room, event, payload });
                    return true;
                },
            };
        },
        roomEmits,
    };
    return io;
}

const restores: Array<() => void> = [];
function stubMethod(obj: any, prop: string, impl: any) {
    const original = obj[prop];
    obj[prop] = impl;
    restores.push(() => {
        obj[prop] = original;
    });
}

afterEach(() => {
    while (restores.length > 0) {
        const fn = restores.pop();
        try {
            fn?.();
        } catch {}
    }
    clearRateLimitsForTesting();
});

test("interactRichCard enforces conversation membership (IDOR) and blocked direct user rules", async () => {
    const userId = new mongoose.Types.ObjectId().toString();
    const peerId = new mongoose.Types.ObjectId().toString();
    const convId = new mongoose.Types.ObjectId().toString();
    const msgId = new mongoose.Types.ObjectId().toString();

    const io = createMockIo();
    const socket = new MockSocket();
    socket.data = { userId, name: "Tester" };
    registerChatEvents(io, socket as any);

    // 1. Not a member -> rejected
    stubMethod(Conversation, "findOne", () => mockQuery(null));
    await socket.trigger("interactRichCard", {
        messageId: msgId,
        conversationId: convId,
        cardKind: "wyr",
        value: "A",
    });
    const notMemberRes = socket.emitted.find((e) => e.event === "interactRichCard")?.payload;
    assert.equal(notMemberRes?.success, false);
    assert.match(String(notMemberRes?.msg || ""), /member/i);

    // 2. Blocked in direct chat -> rejected
    socket.emitted.length = 0;
    stubMethod(Conversation, "findOne", () =>
        mockQuery({ _id: convId, type: "direct", participants: [userId, peerId] })
    );
    stubMethod(User, "find", () =>
        mockQuery([
            { _id: userId, blockedUsers: [] },
            { _id: peerId, blockedUsers: [userId] },
        ])
    );

    await socket.trigger("interactRichCard", {
        messageId: msgId,
        conversationId: convId,
        cardKind: "event",
        value: "going",
    });
    const blockedRes = socket.emitted.find((e) => e.event === "interactRichCard")?.payload;
    assert.equal(blockedRes?.success, false);
    assert.match(String(blockedRes?.msg || ""), /unavailable/i);
});

test("interactRichCard updates opaque state keys with userId-pinned WYR/RSVP and emits richCardUpdated", async () => {
    const userId = new mongoose.Types.ObjectId().toString();
    const peerId = new mongoose.Types.ObjectId().toString();
    const convId = new mongoose.Types.ObjectId().toString();
    const msgId = new mongoose.Types.ObjectId().toString();

    const io = createMockIo();
    const socket = new MockSocket();
    socket.data = { userId, name: "Alice" };
    registerChatEvents(io, socket as any);

    stubMethod(Conversation, "findOne", () =>
        mockQuery({ _id: convId, type: "group", participants: [userId, peerId] })
    );
    stubMethod(Message, "findOne", () => mockQuery({ _id: msgId, cardState: {} }));

    let lastSetArg: Record<string, any> = {};
    stubMethod(Message, "findByIdAndUpdate", (_id: string, update: any) => {
        lastSetArg = update?.$set || {};
        return mockQuery({
            cardState: {
                checklistCompleted: { "0": true },
                splitPaid: { member_0: true },
                eventRsvp: { [userId]: "going" },
                wyrVotes: { [userId]: "B" },
            },
        });
    });

    // Checklist opaque index
    await socket.trigger("interactRichCard", {
        messageId: msgId,
        conversationId: convId,
        cardKind: "checklist",
        actionKey: "0",
        value: true,
    });
    assert.equal(lastSetArg["cardState.checklistCompleted.0"], true);

    // Split bill key
    await socket.trigger("interactRichCard", {
        messageId: msgId,
        conversationId: convId,
        cardKind: "split",
        actionKey: "member_0",
        value: true,
    });
    assert.equal(lastSetArg["cardState.splitPaid.member_0"], true);

    // WYR enforces authenticated userId key regardless of client actionKey
    await socket.trigger("interactRichCard", {
        messageId: msgId,
        conversationId: convId,
        cardKind: "wyr",
        actionKey: "spoofed_other_user",
        value: "B",
    });
    assert.equal(lastSetArg[`cardState.wyrVotes.${userId}`], "B");
    assert.equal(lastSetArg["cardState.wyrVotes.spoofed_other_user"], undefined);

    const broadcast = io.roomEmits.find((e: any) => e.event === "richCardUpdated");
    assert.ok(broadcast);
    assert.equal(broadcast.room, convId);
    assert.equal(broadcast.payload?.success, true);
    assert.equal(broadcast.payload?.data?.cardState?.wyrVotes?.[userId], "B");
});

test("createPoll validates future endsAt and votePoll closes expired polls & masks anonymous votes", async () => {
    const userId = new mongoose.Types.ObjectId().toString();
    const peerId = new mongoose.Types.ObjectId().toString();
    const convId = new mongoose.Types.ObjectId().toString();
    const msgId = new mongoose.Types.ObjectId().toString();

    const io = createMockIo();
    const socket = new MockSocket();
    socket.data = { userId, name: "Voter" };
    registerChatEvents(io, socket as any);

    // 1. createPoll rejects past endsAt
    stubMethod(Conversation, "findOne", () =>
        mockQuery({
            _id: convId,
            type: "group",
            participants: [userId, peerId],
            admins: [userId],
            disappearingSeconds: 0,
        })
    );
    await socket.trigger("createPoll", {
        conversationId: convId,
        question: "Lunch?",
        options: ["Pizza", "Sushi"],
        isAnonymous: true,
        endsAt: new Date(Date.now() - 60_000).toISOString(),
    });
    const pastPollRes = socket.emitted.find((e) => e.event === "createPoll")?.payload;
    assert.equal(pastPollRes?.success, false);
    assert.match(String(pastPollRes?.msg || ""), /future/i);

    // 2. votePoll rejects expired anonymous poll, auto-closes it, and masks voter identity per participant
    socket.emitted.length = 0;
    io.roomEmits.length = 0;
    let savedClosed = false;
    stubMethod(Message, "findById", async () => ({
        _id: msgId,
        type: "poll",
        conversationId: convId,
        poll: {
            question: "Lunch?",
            isAnonymous: true,
            isClosed: false,
            endsAt: new Date(Date.now() - 5_000),
            options: [
                { id: "o1", text: "Pizza", votes: [{ userId: peerId, userName: "Peer Secret" }] },
                { id: "o2", text: "Sushi", votes: [] },
            ],
        },
        save: async function () {
            savedClosed = Boolean(this.poll.isClosed);
        },
    }));
    stubMethod(Conversation, "findById", () =>
        mockQuery({ _id: convId, participants: [userId, peerId] })
    );

    await socket.trigger("votePoll", {
        messageId: msgId,
        conversationId: convId,
        optionId: "o2",
    });

    assert.equal(savedClosed, true);
    const voteErr = socket.emitted.find((e) => e.event === "votePoll")?.payload;
    assert.equal(voteErr?.success, false);
    assert.match(String(voteErr?.msg || ""), /ended/i);

    const userEmit = io.roomEmits.find((e: any) => e.room === `user:${userId}` && e.event === "pollUpdated");
    assert.ok(userEmit, "anonymous close should notify per user room");
    const optionOneVotes = userEmit.payload?.data?.poll?.options?.[0]?.votes || [];
    assert.equal(optionOneVotes[0]?.userId, "anon");
    assert.equal(optionOneVotes[0]?.userName, "Anonymous");
});

test("createStory sanitizes and saves textAlign, fontSizeMode, and hex gradientColors", async () => {
    const userId = new mongoose.Types.ObjectId().toString();
    const io = createMockIo();
    const socket = new MockSocket();
    socket.data = { userId, name: "Author" };
    registerAppEvents(io, socket as any);

    let createdDoc: any = null;
    stubMethod(Story, "create", async (doc: any) => {
        createdDoc = { _id: new mongoose.Types.ObjectId().toString(), ...doc };
        return createdDoc;
    });
    stubMethod(Conversation, "find", () => mockQuery([]));
    stubMethod(User, "findById", () => mockQuery({ _id: userId, blockedUsers: [], privacy: {} }));

    await socket.trigger("createStory", {
        type: "text",
        text: "Bydrop Launch!",
        textAlign: "right",
        fontSizeMode: "large",
        gradientColors: ["#F59E0B", "javascript:alert(1)", "#B45309", "#111111", "#222222", "#333333"],
        backgroundColor: "not-a-color",
    });

    const storyRes = socket.emitted.find((e) => e.event === "createStory")?.payload;
    assert.equal(storyRes?.success, true);
    assert.equal(createdDoc?.textAlign, "right");
    assert.equal(createdDoc?.fontSizeMode, "large");
    assert.deepEqual(createdDoc?.gradientColors, ["#F59E0B", "#B45309", "#111111", "#222222"]);
    assert.equal(createdDoc?.backgroundColor, "#F59E0B");
});

test("toggleMuteConversation emits matching toggleMuteConversation event and moderator report actions enforce role & strip HTML", async () => {
    const modId = new mongoose.Types.ObjectId().toString();
    const nonModId = new mongoose.Types.ObjectId().toString();
    const convId = new mongoose.Types.ObjectId().toString();
    const reportId = new mongoose.Types.ObjectId().toString();

    const io = createMockIo();

    // 1. Mute parity
    const muteSock = new MockSocket();
    muteSock.data = { userId: modId };
    registerChatEvents(io, muteSock as any);
    stubMethod(Conversation, "findOne", async () => ({
        _id: convId,
        participants: [modId],
        mutedBy: [],
        save: async () => {},
    }));
    await muteSock.trigger("toggleMuteConversation", { conversationId: convId, durationHours: 8 });
    const muteRes = muteSock.emitted.find((e) => e.event === "toggleMuteConversation")?.payload;
    assert.equal(muteRes?.success, true);
    assert.equal(muteRes?.data?.isMuted, true);

    // 2. Non-moderator blocked from moderator:listReports
    const nonModSock = new MockSocket();
    nonModSock.data = { userId: nonModId };
    registerAppEvents(io, nonModSock as any);
    stubMethod(User, "findById", () => mockQuery({ _id: nonModId, isModerator: false, isDeleted: false }));
    await nonModSock.trigger("moderator:listReports");
    const forbiddenRes = nonModSock.emitted.find((e) => e.event === "moderator:listReports")?.payload;
    assert.equal(forbiddenRes?.success, false);
    assert.equal(forbiddenRes?.msg, "Forbidden");

    // 3. Moderator updates report status cleanly & strips HTML from note
    const modSock = new MockSocket();
    modSock.data = { userId: modId };
    registerAppEvents(io, modSock as any);
    stubMethod(User, "findById", () => mockQuery({ _id: modId, isModerator: true, isDeleted: false }));
    let capturedNote = "";
    stubMethod(Report, "findByIdAndUpdate", (_id: string, update: any) => {
        capturedNote = update?.$set?.moderatorNote || "";
        return mockQuery({ _id: reportId, status: "actioned", moderatorNote: capturedNote });
    });

    await modSock.trigger("moderator:updateReportStatus", {
        reportId,
        status: "actioned",
        moderatorNote: "<b>Resolved</b> spam incident",
    });
    const modUpdateRes = modSock.emitted.find((e) => e.event === "moderator:updateReportStatus")?.payload;
    assert.equal(modUpdateRes?.success, true);
    assert.equal(capturedNote, "Resolved spam incident");
});
