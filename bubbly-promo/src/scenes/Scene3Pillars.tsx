import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";
import { BUBBLY_SPRING, CinematicAtmosphere, MaskedSlideWord } from "../components/CinematicAtmosphere";

/**
 * Scene 3 (Frames 600–900 / 10–15s @ 60fps, local 0–300):
 * Beat-synced Speed, Privacy, Simplicity micro-animations + Match-Cut 3 directional whip-pan.
 */
export const Scene3Pillars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Motion blur during initial expansion (0–24) and final whip-pan (270–300)
  const activeShutter = frame < 24 || frame >= 270 ? 240 : 0;

  // Match-Cut 2 landing zoom-out from notification card
  const introScale = interpolate(frame, [0, 22], [1.14, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Match-Cut 3: Directional whip-pan left out of Scene 3 (272–300)
  const whipX = interpolate(frame, [272, 300], [0, -1920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Beat-locked pillar entrances (0, 90, 180)
  const card1 = spring({ frame, fps, config: BUBBLY_SPRING });
  const card2 = spring({ frame: Math.max(0, frame - 90), fps, config: BUBBLY_SPRING });
  const card3 = spring({ frame: Math.max(0, frame - 180), fps, config: BUBBLY_SPRING });

  // Pillar 1: Speed counter (450ms -> 0ms on Beat 30)
  const latencyMs = Math.round(
    interpolate(frame, [12, 48], [450, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  // Pillar 2: 4-digit PIN dots fill on half-beats (105, 120, 135, 150)
  const pinFilledCount =
    frame < 105 ? 0 : frame < 120 ? 1 : frame < 135 ? 2 : frame < 150 ? 3 : 4;

  // Pillar 3: /omw -> On my way! 🚗 on Beat 210
  const expandedReply = frame >= 210;
  const replyPop = spring({ frame: Math.max(0, frame - 210), fps, config: BUBBLY_SPRING });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BUBBLY_COLORS.neutral900,
        fontFamily: BUBBLY_FONT,
        overflow: "hidden",
      }}
    >
      <CinematicAtmosphere dark parallaxX={whipX * 0.25} />

      <CameraMotionBlur samples={6} shutterAngle={activeShutter}>
        <AbsoluteFill
          style={{
            padding: "64px 86px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `translateX(${whipX}px) scale(${introScale})`,
          }}
        >
          {/* Top kinetic masked header */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div>
              <MaskedSlideWord
                delay={0}
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 3,
                  color: BUBBLY_COLORS.primary,
                  marginBottom: 10,
                }}
              >
                BUILT DIFFERENT UNDER THE HOOD
              </MaskedSlideWord>
              <div style={{ display: "flex", gap: 22 }}>
                <MaskedSlideWord delay={6} style={{ fontSize: 68, fontWeight: 800, letterSpacing: -2.5, color: BUBBLY_COLORS.white, lineHeight: 1.04 }}>
                  Speed.
                </MaskedSlideWord>
                <MaskedSlideWord delay={14} style={{ fontSize: 68, fontWeight: 800, letterSpacing: -2.5, color: BUBBLY_COLORS.white, lineHeight: 1.04 }}>
                  Privacy.
                </MaskedSlideWord>
                <MaskedSlideWord delay={22} style={{ fontSize: 68, fontWeight: 800, letterSpacing: -2.5, color: BUBBLY_COLORS.primary, lineHeight: 1.04 }}>
                  Simplicity.
                </MaskedSlideWord>
              </div>
            </div>

            <MaskedSlideWord
              delay={18}
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 999,
                padding: "10px 22px",
                color: BUBBLY_COLORS.primaryLight,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              Engineered for Zero Friction
            </MaskedSlideWord>
          </div>

          {/* 3 Micro-Animation Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, height: 670 }}>
            {/* Pillar 1: SPEED */}
            <div
              style={{
                backgroundColor: BUBBLY_COLORS.warmCream,
                borderRadius: 34,
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: card1,
                transform: `translateY(${(1 - card1) * 55}px) scale(${0.92 + card1 * 0.08})`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: BUBBLY_COLORS.primaryLight,
                    color: BUBBLY_COLORS.primaryDark,
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  <span>⚡ 01 · SPEED</span>
                </div>
                <div style={{ fontSize: 44, fontWeight: 800, color: BUBBLY_COLORS.neutral900, letterSpacing: -1.5, marginTop: 18 }}>
                  Instant Sync.
                </div>
                <div style={{ fontSize: 20, color: BUBBLY_COLORS.neutral500, marginTop: 8, lineHeight: 1.4 }}>
                  Two-tier cache + optimistic bubbles render before the network blinks.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: BUBBLY_COLORS.neutral900,
                  borderRadius: 24,
                  padding: "26px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: BUBBLY_COLORS.neutral400 }}>RENDER LATENCY</span>
                  <span
                    style={{
                      fontSize: 54,
                      fontWeight: 800,
                      color: latencyMs === 0 ? BUBBLY_COLORS.green : BUBBLY_COLORS.primary,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {latencyMs}ms
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: BUBBLY_COLORS.myBubble,
                    borderRadius: 16,
                    padding: "13px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 16, fontWeight: 700, color: BUBBLY_COLORS.neutral900 }}>
                    Hey! Just sent the file ⚡
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 800, color: BUBBLY_COLORS.primaryDark }}>
                    {frame >= 60 ? "✓✓" : "✓"}
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 2: PRIVACY */}
            <div
              style={{
                backgroundColor: "#24211e",
                border: "1.5px solid rgba(245, 158, 11, 0.28)",
                borderRadius: 34,
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: card2,
                transform: `translateY(${(1 - card2) * 55}px) scale(${0.92 + card2 * 0.08})`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: "rgba(245, 158, 11, 0.16)",
                    color: BUBBLY_COLORS.primary,
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  <span>🔒 02 · PRIVACY</span>
                </div>
                <div style={{ fontSize: 44, fontWeight: 800, color: BUBBLY_COLORS.white, letterSpacing: -1.5, marginTop: 18 }}>
                  Vault Locked.
                </div>
                <div style={{ fontSize: 20, color: BUBBLY_COLORS.neutral400, marginTop: 8, lineHeight: 1.4 }}>
                  TweetNaCl E2EE encryption + 4-digit Secret Vault hides private chats.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: BUBBLY_COLORS.neutral900,
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 24,
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div style={{ display: "flex", gap: 16 }}>
                  {[0, 1, 2, 3].map((idx) => {
                    const filled = pinFilledCount > idx;
                    return (
                      <div
                        key={idx}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 999,
                          backgroundColor: filled ? BUBBLY_COLORS.primary : "#383430",
                          transform: `scale(${filled ? 1.15 : 1})`,
                        }}
                      />
                    );
                  })}
                </div>
                <div
                  style={{
                    backgroundColor: pinFilledCount >= 4 ? "rgba(34, 197, 94, 0.16)" : "rgba(255,255,255,0.06)",
                    color: pinFilledCount >= 4 ? "#86efac" : BUBBLY_COLORS.neutral400,
                    padding: "10px 18px",
                    borderRadius: 999,
                    fontSize: 15,
                    fontWeight: 800,
                  }}
                >
                  {pinFilledCount >= 4 ? "🛡️ Secret Vault Secured" : "Encrypting with TweetNaCl..."}
                </div>
              </div>
            </div>

            {/* Pillar 3: SIMPLICITY */}
            <div
              style={{
                backgroundColor: BUBBLY_COLORS.primary,
                borderRadius: 34,
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: card3,
                transform: `translateY(${(1 - card3) * 55}px) scale(${0.92 + card3 * 0.08})`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: BUBBLY_COLORS.neutral900,
                    color: BUBBLY_COLORS.primary,
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  <span>✨ 03 · SIMPLICITY</span>
                </div>
                <div style={{ fontSize: 44, fontWeight: 800, color: BUBBLY_COLORS.neutral900, letterSpacing: -1.5, marginTop: 18 }}>
                  Slash & Go.
                </div>
                <div style={{ fontSize: 20, color: BUBBLY_COLORS.neutral800, marginTop: 8, lineHeight: 1.4, fontWeight: 500 }}>
                  Type <strong style={{ fontWeight: 800 }}>/</strong> for instant snippets, polls, checklists & silent delivery.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: BUBBLY_COLORS.white,
                  borderRadius: 24,
                  padding: "24px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    backgroundColor: BUBBLY_COLORS.neutral100,
                    borderRadius: 14,
                    padding: "11px 15px",
                    fontSize: 17,
                    fontWeight: 700,
                    color: BUBBLY_COLORS.neutral700,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{expandedReply ? "On my way! 🚗" : "/omw"}</span>
                  <span style={{ color: BUBBLY_COLORS.primaryDark }}>⏎</span>
                </div>
                <div
                  style={{
                    backgroundColor: BUBBLY_COLORS.myBubble,
                    borderRadius: 16,
                    padding: "12px 16px",
                    fontSize: 17,
                    fontWeight: 700,
                    color: BUBBLY_COLORS.neutral900,
                    opacity: expandedReply ? replyPop : 0.35,
                    transform: `scale(${expandedReply ? 0.94 + replyPop * 0.06 : 0.94})`,
                  }}
                >
                  {expandedReply ? "On my way! 🚗 · Sent silently 🔕" : "Tap /omw · /busy · /thx"}
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </CameraMotionBlur>
    </AbsoluteFill>
  );
};
