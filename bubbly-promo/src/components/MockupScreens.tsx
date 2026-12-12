import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";
import { BUBBLY_SPRING } from "./CinematicAtmosphere";

type AvatarBadgeProps = {
  readonly initials: string;
  readonly bg: string;
  readonly size?: number;
  readonly online?: boolean;
  readonly storyRing?: boolean;
  readonly textColor?: string;
};

const AvatarBadge: React.FC<AvatarBadgeProps> = ({
  initials,
  bg,
  size = 44,
  online = false,
  storyRing = false,
  textColor = BUBBLY_COLORS.white,
}) => {
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      {storyRing && (
        <div
          style={{
            position: "absolute",
            inset: -3,
            borderRadius: 999,
            background: "linear-gradient(135deg, #f59e0b, #facc15, #fde047)",
            padding: 2.5,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 999,
              backgroundColor: BUBBLY_COLORS.white,
            }}
          />
        </div>
      )}
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: 999,
          backgroundColor: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: size * 0.36,
          color: textColor,
          fontFamily: BUBBLY_FONT,
        }}
      >
        {initials}
      </div>
      {online && (
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: Math.max(10, size * 0.25),
            height: Math.max(10, size * 0.25),
            borderRadius: 999,
            backgroundColor: BUBBLY_COLORS.green,
            border: "2px solid #FFFFFF",
          }}
        />
      )}
    </div>
  );
};

/**
 * Animated 3-dot typing indicator synced to 60fps
 */
const TypingDots: React.FC<{ readonly frame: number; readonly color?: string; readonly size?: number }> = ({
  frame,
  color = BUBBLY_COLORS.primaryDark,
  size = 6,
}) => {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      {[0, 1, 2].map((idx) => {
        const y = Math.sin((frame - idx * 6) * 0.22) * 3;
        return (
          <div
            key={idx}
            style={{
              width: size,
              height: size,
              borderRadius: 999,
              backgroundColor: color,
              transform: `translateY(${y}px)`,
              opacity: 0.65 + (0.35 * (1 - y / 3)) / 2,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Hyper-alive Home Screen (frontend/app/(main)/home.tsx) with animated typing -> live message arrival
 */
export const BubblyHomeScreen: React.FC<{
  readonly frame?: number;
}> = ({ frame = 60 }) => {
  const scrollOffset = interpolate(frame, [40, 280], [0, -22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const isMayaTyping = frame < 60;
  const mayaMsgSpring = spring({
    frame: Math.max(0, frame - 60),
    fps: 60,
    config: BUBBLY_SPRING,
  });

  const stories = [
    { name: "Your story", initials: "+", bg: "#fef3c7", color: "#d97706", ring: false },
    { name: "Maya", initials: "MK", bg: "#f59e0b", color: "#1c1917", ring: true },
    { name: "Liam", initials: "LC", bg: "#0284c7", color: "#fff", ring: true },
    { name: "Aria", initials: "AR", bg: "#6366f1", color: "#fff", ring: true },
    { name: "Noah", initials: "NP", bg: "#10b981", color: "#fff", ring: false },
  ];

  const chats = [
    {
      name: "Maya Kapoor",
      initials: "MK",
      bg: "#f59e0b",
      textColor: "#1c1917",
      preview: "¡Nos vemos en el café a las 5! ☕",
      time: "9:41 AM",
      unread: isMayaTyping ? 1 : 2,
      online: true,
      isTyping: isMayaTyping,
    },
    {
      name: "Product Launch Team",
      initials: "PL",
      bg: "#1c1917",
      textColor: "#facc15",
      preview: "✅ Launch Checklist · 3/3 (100%)",
      time: "9:28 AM",
      unread: 4,
      online: false,
      isTyping: false,
    },
    {
      name: "Liam Chen",
      initials: "LC",
      bg: "#0284c7",
      textColor: "#fff",
      preview: "Voice note · 0:18",
      time: "Yesterday",
      unread: 0,
      online: true,
      isTyping: false,
    },
    {
      name: "Aria Patel",
      initials: "AR",
      bg: "#6366f1",
      textColor: "#fff",
      preview: "Sent a 24h story reply ✨",
      time: "Yesterday",
      unread: 0,
      online: false,
      isTyping: false,
    },
  ];

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: BUBBLY_COLORS.neutral900,
        display: "flex",
        flexDirection: "column",
        fontFamily: BUBBLY_FONT,
      }}
    >
      {/* Dark Obsidian Top Header */}
      <div style={{ padding: "50px 18px 16px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <span
                style={{
                  backgroundColor: BUBBLY_COLORS.primary,
                  color: BUBBLY_COLORS.neutral900,
                  fontSize: 9.5,
                  fontWeight: 800,
                  padding: "2px 7px",
                  borderRadius: 999,
                }}
              >
                V4.2.1
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  backgroundColor: "rgba(34, 197, 94, 0.16)",
                  color: "#86efac",
                  fontSize: 9.5,
                  fontWeight: 700,
                  padding: "2px 7px",
                  borderRadius: 999,
                }}
              >
                <span
                  style={{
                    width: 5.5,
                    height: 5.5,
                    borderRadius: 999,
                    backgroundColor: BUBBLY_COLORS.green,
                    transform: `scale(${1 + Math.sin(frame * 0.15) * 0.2})`,
                  }}
                />
                Live
              </span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.62)", fontWeight: 500 }}>
                Good evening 🌙
              </span>
            </div>
            <div style={{ fontSize: 21, fontWeight: 800, color: BUBBLY_COLORS.white, letterSpacing: -0.4 }}>
              Arnav's Chats
            </div>
          </div>

          <AvatarBadge initials="AK" bg={BUBBLY_COLORS.primary} textColor="#1c1917" size={38} online />
        </div>

        {/* Quick Action Pill Bar */}
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {[
            { label: "QR", icon: "⊞" },
            { label: "Calls", icon: "📞" },
            { label: "Vault", icon: "🔒" },
            { label: "Settings", icon: "⚙" },
          ].map((pill) => (
            <div
              key={pill.label}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 999,
                padding: "6px 8px",
                color: BUBBLY_COLORS.white,
                fontSize: 10.5,
                fontWeight: 700,
              }}
            >
              <span style={{ fontSize: 11 }}>{pill.icon}</span>
              <span>{pill.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* White Rounded Sheet */}
      <div
        style={{
          flex: 1,
          backgroundColor: BUBBLY_COLORS.white,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          padding: "16px 16px 24px 16px",
          display: "flex",
          flexDirection: "column",
          gap: 13,
          overflow: "hidden",
        }}
      >
        {/* StoryBar */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          {stories.map((s) => (
            <div key={s.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, width: 58 }}>
              <AvatarBadge initials={s.initials} bg={s.bg} textColor={s.color} size={46} storyRing={s.ring} />
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: s.ring ? 700 : 500,
                  color: s.ring ? BUBBLY_COLORS.neutral900 : BUBBLY_COLORS.neutral500,
                  whiteSpace: "nowrap",
                }}
              >
                {s.name}
              </span>
            </div>
          ))}
        </div>

        {/* Segmented Tabs */}
        <div
          style={{
            display: "flex",
            backgroundColor: BUBBLY_COLORS.neutral100,
            borderRadius: 14,
            padding: 3,
            gap: 4,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: BUBBLY_COLORS.white,
              borderRadius: 11,
              padding: "7px 10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: BUBBLY_COLORS.neutral900,
              boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
            }}
          >
            <span>Direct Chats</span>
            <span
              style={{
                backgroundColor: BUBBLY_COLORS.primary,
                color: BUBBLY_COLORS.neutral900,
                fontSize: 9.5,
                fontWeight: 800,
                padding: "1px 6px",
                borderRadius: 999,
              }}
            >
              6
            </span>
          </div>
          <div
            style={{
              flex: 1,
              padding: "7px 10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 600,
              color: BUBBLY_COLORS.neutral400,
            }}
          >
            Groups
          </div>
        </div>

        {/* Filter Chips */}
        <div style={{ display: "flex", gap: 6 }}>
          {[
            { label: "All (12)", active: true },
            { label: "Unread (6)", active: false },
            { label: "Pinned", active: false },
            { label: "💛 Friends", active: false },
          ].map((chip) => (
            <div
              key={chip.label}
              style={{
                padding: "5px 10px",
                borderRadius: 999,
                fontSize: 10.5,
                fontWeight: chip.active ? 700 : 500,
                backgroundColor: chip.active ? BUBBLY_COLORS.primaryLight : BUBBLY_COLORS.neutral100,
                border: chip.active ? `1px solid ${BUBBLY_COLORS.primary}` : `1px solid ${BUBBLY_COLORS.neutral200}`,
                color: chip.active ? BUBBLY_COLORS.neutral900 : BUBBLY_COLORS.neutral500,
                whiteSpace: "nowrap",
              }}
            >
              {chip.label}
            </div>
          ))}
        </div>

        {/* Conversations List */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            transform: `translateY(${scrollOffset}px)`,
          }}
        >
          {chats.map((c, idx) => (
            <div
              key={c.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "9px 10px",
                borderRadius: 16,
                backgroundColor: c.unread > 0 ? "#fffdf5" : BUBBLY_COLORS.white,
                border: c.unread > 0 ? "1px solid rgba(245, 158, 11, 0.24)" : "1px solid rgba(0,0,0,0.04)",
              }}
            >
              <AvatarBadge initials={c.initials} bg={c.bg} textColor={c.textColor} size={42} online={c.online} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: BUBBLY_COLORS.neutral900 }}>
                    {c.name}
                  </span>
                  <span style={{ fontSize: 10, color: c.unread > 0 ? BUBBLY_COLORS.primaryDark : BUBBLY_COLORS.neutral400, fontWeight: 600 }}>
                    {c.time}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
                  {c.isTyping ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <TypingDots frame={frame} size={5} />
                      <span style={{ fontSize: 11, fontWeight: 700, color: BUBBLY_COLORS.primaryDark }}>
                        typing...
                      </span>
                    </div>
                  ) : (
                    <span
                      style={{
                        fontSize: 11.5,
                        color: c.unread > 0 ? BUBBLY_COLORS.neutral700 : BUBBLY_COLORS.neutral500,
                        fontWeight: c.unread > 0 ? 600 : 400,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        transform: idx === 0 ? `scale(${0.95 + mayaMsgSpring * 0.05})` : undefined,
                      }}
                    >
                      {c.preview}
                    </span>
                  )}
                  {c.unread > 0 && (
                    <span
                      style={{
                        background: "linear-gradient(135deg, #f59e0b, #ea580c)",
                        color: BUBBLY_COLORS.white,
                        fontSize: 10,
                        fontWeight: 800,
                        minWidth: 18,
                        height: 18,
                        borderRadius: 999,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0 5px",
                        marginLeft: 6,
                        transform: idx === 0 && !isMayaTyping ? `scale(${0.7 + mayaMsgSpring * 0.3})` : undefined,
                      }}
                    >
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Honey Amber FAB */}
      <div
        style={{
          position: "absolute",
          right: 18,
          bottom: 24,
          width: 46,
          height: 46,
          borderRadius: 999,
          backgroundColor: BUBBLY_COLORS.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 800,
          color: BUBBLY_COLORS.neutral900,
          boxShadow: "0 8px 18px rgba(245, 158, 11, 0.35)",
        }}
      >
        +
      </div>
    </div>
  );
};

/**
 * Hyper-Alive Chat Screen (conversation.tsx + RichChatFeatures.tsx):
 * - Sequential typing indicator -> bubble pop-in
 * - 1-Tap AI Translate morph + shimmer scan across bubble
 */
export const BubblyChatScreen: React.FC<{
  readonly frame: number;
  readonly translateClickFrame: number;
  readonly highlightTranslateBtn?: boolean;
}> = ({ frame, translateClickFrame, highlightTranslateBtn = false }) => {
  const showTyping = frame < 36;
  const bubble1Pop = spring({ frame: Math.max(0, frame - 36), fps: 60, config: BUBBLY_SPRING });
  const bubble2Pop = spring({ frame: Math.max(0, frame - 56), fps: 60, config: BUBBLY_SPRING });
  const checklistPop = spring({ frame: Math.max(0, frame - 70), fps: 60, config: BUBBLY_SPRING });

  const translated = frame >= translateClickFrame + 4;
  const translateMorph = spring({
    frame: Math.max(0, frame - (translateClickFrame + 4)),
    fps: 60,
    config: BUBBLY_SPRING,
  });

  // Diagonal shimmer sweep across bubble right after translate click
  const shimmerX = interpolate(
    frame,
    [translateClickFrame + 2, translateClickFrame + 32],
    [-100, 140],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: BUBBLY_COLORS.neutral50,
        display: "flex",
        flexDirection: "column",
        fontFamily: BUBBLY_FONT,
      }}
    >
      {/* Chat Header */}
      <div
        style={{
          backgroundColor: BUBBLY_COLORS.neutral900,
          padding: "48px 16px 14px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 17, fontWeight: 700 }}>‹</span>
          <AvatarBadge initials="MK" bg={BUBBLY_COLORS.primary} textColor="#1c1917" size={38} online />
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: BUBBLY_COLORS.white }}>Maya Kapoor</div>
            <div style={{ fontSize: 10.5, fontWeight: 600, color: "#86efac" }}>
              {showTyping ? "Typing..." : "● Online · E2EE"}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "6px 11px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.12)",
            color: BUBBLY_COLORS.white,
            fontSize: 11,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: 4,
            border: "1px solid rgba(255,255,255,0.16)",
          }}
        >
          <span>📞</span>
          <span>HD Call</span>
        </div>
      </div>

      {/* Messages Body */}
      <div style={{ flex: 1, padding: "14px 14px", display: "flex", flexDirection: "column", gap: 11 }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <span
            style={{
              backgroundColor: BUBBLY_COLORS.neutral100,
              border: `1px solid ${BUBBLY_COLORS.neutral200}`,
              color: BUBBLY_COLORS.neutral500,
              fontSize: 10,
              fontWeight: 700,
              padding: "3px 10px",
              borderRadius: 999,
            }}
          >
            Today
          </span>
        </div>

        {/* Sequential Typing Dots -> Foreign Bubble -> Morphing Translation */}
        {showTyping ? (
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: BUBBLY_COLORS.otherBubble,
              border: `1px solid ${BUBBLY_COLORS.neutral200}`,
              borderRadius: 16,
              borderBottomLeftRadius: 4,
              padding: "12px 16px",
            }}
          >
            <TypingDots frame={frame} color={BUBBLY_COLORS.neutral500} size={6} />
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 6,
              opacity: bubble1Pop,
              transform: `translateY(${(1 - bubble1Pop) * 14}px) scale(${0.92 + bubble1Pop * 0.08})`,
              transformOrigin: "left bottom",
            }}
          >
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: translated ? "#fffbeb" : BUBBLY_COLORS.otherBubble,
                border: `1.5px solid ${translated ? BUBBLY_COLORS.primary : BUBBLY_COLORS.neutral200}`,
                borderRadius: 16,
                borderBottomLeftRadius: 4,
                padding: "10px 13px",
                maxWidth: "88%",
              }}
            >
              {/* Shimmer sweep on translate */}
              {frame >= translateClickFrame + 2 && frame <= translateClickFrame + 32 && (
                <div
                  style={{
                    position: "absolute",
                    top: -20,
                    bottom: -20,
                    left: `${shimmerX}%`,
                    width: 60,
                    background:
                      "linear-gradient(90deg, rgba(250,204,21,0) 0%, rgba(250,204,21,0.5) 50%, rgba(250,204,21,0) 100%)",
                    transform: "rotate(18deg)",
                    pointerEvents: "none",
                  }}
                />
              )}

              {/* Cross-morphing text */}
              <div
                style={{
                  fontSize: translated ? 11.5 : 13,
                  fontWeight: translated ? 500 : 600,
                  color: translated ? BUBBLY_COLORS.neutral400 : BUBBLY_COLORS.neutral900,
                  textDecoration: translated ? "line-through" : "none",
                  lineHeight: 1.35,
                }}
              >
                ¡Nos vemos en el café a las 5! ☕
              </div>

              {translated && (
                <div
                  style={{
                    marginTop: 7,
                    paddingTop: 7,
                    borderTop: `1px solid ${BUBBLY_COLORS.primaryLight}`,
                    opacity: translateMorph,
                    transform: `translateY(${(1 - translateMorph) * 8}px)`,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      backgroundColor: BUBBLY_COLORS.primaryLight,
                      color: BUBBLY_COLORS.primaryDark,
                      fontSize: 9.5,
                      fontWeight: 800,
                      padding: "2px 7px",
                      borderRadius: 999,
                      marginBottom: 4,
                    }}
                  >
                    <span>✨ AI TRANSLATED · ES → EN</span>
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: BUBBLY_COLORS.neutral900 }}>
                    See you at the café at 5! ☕
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 999,
                backgroundColor: translated
                  ? BUBBLY_COLORS.emerald
                  : highlightTranslateBtn
                    ? BUBBLY_COLORS.primary
                    : BUBBLY_COLORS.neutral900,
                color: translated
                  ? BUBBLY_COLORS.white
                  : highlightTranslateBtn
                    ? BUBBLY_COLORS.neutral900
                    : BUBBLY_COLORS.primaryLight,
                fontSize: 11,
                fontWeight: 800,
                border: `1.5px solid ${translated ? BUBBLY_COLORS.emerald : BUBBLY_COLORS.primary}`,
              }}
            >
              <span>{translated ? "✓" : "🌐"}</span>
              <span>{translated ? "Translated to English" : "1-Tap AI Translate"}</span>
            </div>
          </div>
        )}

        {/* My Bubble (#FFF2C6) popping in sequentially */}
        {frame >= 56 && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              opacity: bubble2Pop,
              transform: `translateY(${(1 - bubble2Pop) * 16}px) scale(${0.92 + bubble2Pop * 0.08})`,
              transformOrigin: "right bottom",
            }}
          >
            <div
              style={{
                backgroundColor: BUBBLY_COLORS.myBubble,
                border: "1px solid rgba(245, 158, 11, 0.25)",
                borderRadius: 16,
                borderBottomRightRadius: 4,
                padding: "10px 13px",
                maxWidth: "82%",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: BUBBLY_COLORS.neutral900 }}>
                On my way! Bringing the deck 🚀
              </div>
              <div style={{ fontSize: 9.5, color: BUBBLY_COLORS.primaryDark, fontWeight: 700, textAlign: "right", marginTop: 3 }}>
                9:41 AM ✓✓
              </div>
            </div>
          </div>
        )}

        {/* Shared Checklist Card */}
        {frame >= 70 && (
          <div
            style={{
              backgroundColor: BUBBLY_COLORS.white,
              borderRadius: 16,
              padding: "11px 12px",
              border: `1px solid ${BUBBLY_COLORS.neutral200}`,
              opacity: checklistPop,
              transform: `translateY(${(1 - checklistPop) * 18}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  backgroundColor: "#dcfce7",
                  color: "#15803d",
                  fontSize: 9.5,
                  fontWeight: 800,
                  padding: "2px 8px",
                  borderRadius: 999,
                }}
              >
                ✓ ALL DONE
              </span>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: "#15803d" }}>3/3 (100%)</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: BUBBLY_COLORS.neutral900, marginTop: 5 }}>
              Launch Day Checklist
            </div>
            <div style={{ height: 5, borderRadius: 999, backgroundColor: BUBBLY_COLORS.neutral100, marginTop: 6, overflow: "hidden" }}>
              <div style={{ width: "100%", height: "100%", backgroundColor: "#16a34a" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 7 }}>
              {["E2EE Vault keys synced", "Agora HD audio live"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: BUBBLY_COLORS.neutral500 }}>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      backgroundColor: BUBBLY_COLORS.primary,
                      color: BUBBLY_COLORS.neutral900,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9.5,
                      fontWeight: 900,
                    }}
                  >
                    ✓
                  </span>
                  <span style={{ textDecoration: "line-through" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Composer Bar */}
      <div
        style={{
          padding: "10px 14px 20px 14px",
          backgroundColor: BUBBLY_COLORS.white,
          borderTop: `1px solid ${BUBBLY_COLORS.neutral200}`,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            backgroundColor: BUBBLY_COLORS.primaryLight,
            color: BUBBLY_COLORS.primaryDark,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: 16,
          }}
        >
          +
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: BUBBLY_COLORS.neutral100,
            borderRadius: 999,
            padding: "8px 13px",
            fontSize: 11.5,
            color: BUBBLY_COLORS.neutral400,
            fontWeight: 500,
          }}
        >
          Type / for quick replies...
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            backgroundColor: BUBBLY_COLORS.primary,
            color: BUBBLY_COLORS.neutral900,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 900,
            fontSize: 13,
          }}
        >
          ↑
        </div>
      </div>
    </div>
  );
};

/**
 * Animated SVG Padlock whose shackle lifts & swings open smoothly on unlock
 */
const AnimatedPadlockSvg: React.FC<{ readonly openProgress: number }> = ({ openProgress }) => {
  const shackleLift = interpolate(openProgress, [0, 1], [0, -8]);
  const shackleRotate = interpolate(openProgress, [0, 1], [0, -26]);
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
      {/* Shackle */}
      <g transform={`translate(24 16) rotate(${shackleRotate}) translate(-24 -16) translate(0 ${shackleLift})`}>
        <path
          d="M11 16V11.5C11 7.63401 14.134 4.5 18 4.5C21.866 4.5 25 7.63401 25 11.5V16"
          stroke={openProgress > 0.5 ? "#15803d" : BUBBLY_COLORS.primaryDark}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
      {/* Body */}
      <rect
        x="8"
        y="15"
        width="20"
        height="16"
        rx="4.5"
        fill={openProgress > 0.5 ? "#22c55e" : BUBBLY_COLORS.primary}
      />
      <circle cx="18" cy="23" r="2.2" fill={BUBBLY_COLORS.neutral900} />
    </svg>
  );
};

/**
 * Hyper-Alive Secret Chat Vault Screen (vault.tsx):
 * - PIN fills on half-beats
 * - Padlock shackle lifts open on unlock + diagonal security scan shimmer
 */
export const BubblyVaultScreen: React.FC<{
  readonly frame: number;
  readonly unlockClickFrame: number;
  readonly pinCount?: number;
}> = ({ frame, unlockClickFrame, pinCount = 4 }) => {
  const unlockProg = spring({
    frame: Math.max(0, frame - unlockClickFrame),
    fps: 60,
    config: BUBBLY_SPRING,
  });
  const showChats = frame >= unlockClickFrame + 18;
  const chatsReveal = spring({
    frame: Math.max(0, frame - (unlockClickFrame + 18)),
    fps: 60,
    config: BUBBLY_SPRING,
  });

  const scanShimmerX = interpolate(
    frame,
    [unlockClickFrame + 14, unlockClickFrame + 50],
    [-80, 140],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: BUBBLY_COLORS.white,
        display: "flex",
        flexDirection: "column",
        fontFamily: BUBBLY_FONT,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "50px 18px 12px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${BUBBLY_COLORS.neutral100}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: BUBBLY_COLORS.neutral900 }}>‹</span>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: BUBBLY_COLORS.neutral900 }}>
              Secret Chat Vault
            </div>
            <div style={{ fontSize: 10.5, fontWeight: 600, color: BUBBLY_COLORS.neutral400 }}>
              {showChats ? "3 hidden encrypted chats" : "4-Digit PIN Protected"}
            </div>
          </div>
        </div>
        <span
          style={{
            backgroundColor: showChats ? "#dcfce7" : BUBBLY_COLORS.primaryLight,
            color: showChats ? "#15803d" : BUBBLY_COLORS.primaryDark,
            fontSize: 10,
            fontWeight: 800,
            padding: "4px 9px",
            borderRadius: 999,
          }}
        >
          {showChats ? "UNLOCKED" : "E2EE LOCKED"}
        </span>
      </div>

      {!showChats ? (
        <div
          style={{
            flex: 1,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 13,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              backgroundColor: unlockProg > 0.4 ? "#dcfce7" : BUBBLY_COLORS.primaryLight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `2px solid ${unlockProg > 0.4 ? BUBBLY_COLORS.green : BUBBLY_COLORS.primary}`,
              transform: `scale(${1 + unlockProg * 0.08})`,
            }}
          >
            <AnimatedPadlockSvg openProgress={unlockProg} />
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: BUBBLY_COLORS.neutral900 }}>
              {unlockProg > 0.4 ? "PIN Verified ✓" : "Enter Vault PIN"}
            </div>
            <div style={{ fontSize: 11.5, color: BUBBLY_COLORS.neutral500, marginTop: 4 }}>
              Hidden from home screen & end-to-end encrypted
            </div>
          </div>

          {/* 4 PIN dots */}
          <div style={{ display: "flex", gap: 14, margin: "6px 0" }}>
            {[0, 1, 2, 3].map((idx) => {
              const filled = pinCount > idx;
              return (
                <div
                  key={idx}
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: unlockProg > 0.4
                      ? BUBBLY_COLORS.green
                      : filled
                        ? BUBBLY_COLORS.primary
                        : BUBBLY_COLORS.neutral200,
                    transform: `scale(${filled ? 1.15 : 1})`,
                  }}
                />
              );
            })}
          </div>

          {/* Numeric Keypad */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 62px)",
              gap: 10,
              marginTop: 4,
            }}
          >
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((key) => {
              const isActiveKey =
                (key === "1" && pinCount === 1) ||
                (key === "9" && pinCount === 2) ||
                (key === "2" && pinCount === 3) ||
                (key === "4" && pinCount === 4 && unlockProg < 0.3);
              return (
                <div
                  key={key}
                  style={{
                    height: 50,
                    borderRadius: 16,
                    backgroundColor: isActiveKey ? BUBBLY_COLORS.primary : BUBBLY_COLORS.neutral100,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: key === "C" ? 13 : 19,
                    fontWeight: 700,
                    color: isActiveKey ? BUBBLY_COLORS.neutral900 : BUBBLY_COLORS.neutral800,
                    border: isActiveKey ? `2px solid ${BUBBLY_COLORS.primaryDark}` : "1px solid rgba(0,0,0,0.04)",
                    transform: `scale(${isActiveKey ? 0.94 : 1})`,
                  }}
                >
                  {key}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          style={{
            flex: 1,
            padding: "14px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            position: "relative",
          }}
        >
          {/* Security scan shimmer sweep */}
          {frame <= unlockClickFrame + 50 && (
            <div
              style={{
                position: "absolute",
                top: -40,
                bottom: -40,
                left: `${scanShimmerX}%`,
                width: 90,
                background:
                  "linear-gradient(90deg, rgba(16,185,129,0) 0%, rgba(16,185,129,0.22) 50%, rgba(16,185,129,0) 100%)",
                transform: "rotate(16deg)",
                pointerEvents: "none",
                zIndex: 10,
              }}
            />
          )}

          {/* Shield Banner */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: BUBBLY_COLORS.warmAmberTint,
              border: `1px solid ${BUBBLY_COLORS.primary}`,
              borderRadius: 14,
              padding: "10px 12px",
              opacity: chatsReveal,
              transform: `translateY(${(1 - chatsReveal) * 14}px)`,
            }}
          >
            <AnimatedPadlockSvg openProgress={1} />
            <span style={{ fontSize: 11, fontWeight: 700, color: BUBBLY_COLORS.neutral800, lineHeight: 1.35 }}>
              TweetNaCl E2EE unlocked. Hidden from main inbox.
            </span>
          </div>

          {[
            { name: "Project Amber 🔒", msg: "Keys verified · Pitch deck v4", time: "Now", bg: "#1c1917", tc: "#facc15" },
            { name: "Founder Sync 🔒", msg: "Disappearing timer · 24h", time: "14m", bg: "#d97706", tc: "#fff" },
            { name: "Private Notes 🔒", msg: "Encrypted backup saved", time: "2h", bg: "#6366f1", tc: "#fff" },
          ].map((item, idx) => {
            const rowSpring = spring({
              frame: Math.max(0, frame - (unlockClickFrame + 16 + idx * 3)),
              fps: 60,
              config: BUBBLY_SPRING,
            });
            return (
              <div
                key={item.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: "11px 12px",
                  borderRadius: 16,
                  backgroundColor: BUBBLY_COLORS.neutral50,
                  border: `1px solid ${BUBBLY_COLORS.neutral200}`,
                  opacity: rowSpring,
                  transform: `translateY(${(1 - rowSpring) * 18}px)`,
                }}
              >
                <AvatarBadge initials={item.name.slice(0, 2).toUpperCase()} bg={item.bg} textColor={item.tc} size={42} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: BUBBLY_COLORS.neutral900 }}>{item.name}</span>
                    <span style={{ fontSize: 10, color: BUBBLY_COLORS.neutral400, fontWeight: 600 }}>{item.time}</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: BUBBLY_COLORS.neutral500, marginTop: 2 }}>{item.msg}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/**
 * Hyper-Alive Agora HD Voice & Video Call Screen (callScreen.tsx):
 * - Multi-layer acoustic rings at 60fps
 * - Live pulsing voice waveform bars
 */
export const BubblyCallScreen: React.FC<{
  readonly frame?: number;
}> = ({ frame = 0 }) => {
  const pulse = (frame % 60) / 60;
  const ring1Scale = 1 + pulse * 0.5;
  const ring1Opacity = 0.58 * (1 - pulse);
  const pulse2 = ((frame + 30) % 60) / 60;
  const ring2Scale = 1 + pulse2 * 0.72;
  const ring2Opacity = 0.42 * (1 - pulse2);

  const waveBars = [0.45, 0.8, 0.55, 1.0, 0.7, 0.9, 0.5, 0.85, 0.65, 0.95, 0.48];

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: BUBBLY_COLORS.neutral900,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "54px 20px 30px 20px",
        fontFamily: BUBBLY_FONT,
      }}
    >
      {/* HD Agora Pill */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            padding: "5px 12px",
            borderRadius: 999,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              backgroundColor: BUBBLY_COLORS.skyLight,
              transform: `scale(${1 + Math.sin(frame * 0.25) * 0.25})`,
            }}
          />
          <span style={{ fontSize: 10, fontWeight: 800, color: BUBBLY_COLORS.skyLight, letterSpacing: 0.8 }}>
            HD AGORA CHANNEL · E2EE
          </span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: BUBBLY_COLORS.white, marginTop: 4 }}>
          Maya Kapoor
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: BUBBLY_COLORS.primary }}>
          00:14 · Crystal Voice
        </div>
      </div>

      {/* Multi-Layer Acoustic Pulsing Rings + Subtle Glowing Avatar Ring */}
      <div style={{ position: "relative", width: 150, height: 150, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 112,
            height: 112,
            borderRadius: 999,
            border: `2px solid ${BUBBLY_COLORS.primary}`,
            transform: `scale(${ring2Scale})`,
            opacity: ring2Opacity,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 112,
            height: 112,
            borderRadius: 999,
            backgroundColor: BUBBLY_COLORS.primary,
            transform: `scale(${ring1Scale})`,
            opacity: ring1Opacity,
          }}
        />
        <div
          style={{
            position: "relative",
            padding: 4,
            borderRadius: 999,
            background: "linear-gradient(135deg, #fde047, #f59e0b)",
          }}
        >
          <AvatarBadge initials="MK" bg={BUBBLY_COLORS.primary} textColor="#1c1917" size={98} />
        </div>
      </div>

      {/* Live Pulsing Voice Waveform Bars */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 5,
          height: 36,
        }}
      >
        {waveBars.map((amp, i) => {
          const wave = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.16 + i * 0.65)) * amp;
          return (
            <div
              key={i}
              style={{
                width: 4.5,
                height: Math.round(10 + wave * 24),
                borderRadius: 999,
                backgroundColor: i % 2 === 0 ? BUBBLY_COLORS.primary : BUBBLY_COLORS.accent,
              }}
            />
          );
        })}
      </div>

      {/* Bottom Call Dock */}
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          backgroundColor: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.14)",
          borderRadius: 24,
          padding: "12px 10px",
        }}
      >
        {[
          { icon: "🎙️", label: "Mute", bg: "rgba(255,255,255,0.12)" },
          { icon: "🔊", label: "Speaker", bg: BUBBLY_COLORS.primary },
          { icon: "📹", label: "Video", bg: "rgba(255,255,255,0.12)" },
          { icon: "✕", label: "End", bg: BUBBLY_COLORS.rose },
        ].map((btn) => (
          <div key={btn.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                backgroundColor: btn.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 800,
                color: BUBBLY_COLORS.white,
              }}
            >
              {btn.icon}
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.72)" }}>
              {btn.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
