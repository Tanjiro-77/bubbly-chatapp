import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";
import { PhoneFrame25D } from "../components/PhoneFrame25D";
import { BubblyHomeScreen } from "../components/MockupScreens";
import { BubblyBrandBadge } from "../components/BubblyLogo";
import { BUBBLY_SPRING, CinematicAtmosphere, MaskedSlideWord } from "../components/CinematicAtmosphere";

/**
 * Scene 2 (Frames 240–600 / 4–10s @ 60fps, local 0–360):
 * True 3-Layer Depth & Depth-of-Field 3D Device Showcase + Match-Cut 2 Dive into Notification Card.
 */
export const Scene2Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Motion blur during match-cut arrival (0–28) and match-cut dive (318–360)
  const activeShutter = frame < 28 || frame >= 318 ? 220 : 0;

  const enterSpring = spring({
    frame,
    fps,
    config: BUBBLY_SPRING,
  });

  // Subtle 3D float & continuous camera orbit
  const floatY = Math.sin(frame * 0.032) * 10;
  const rotateY = interpolate(frame, [0, 320], [-19, -11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotateX = interpolate(frame, [0, 320], [8, 4.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Diagonal glass sheen sweep across OLED screen
  const sheenPos = interpolate(frame, [20, 290], [-0.45, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Match-Cut 2 (local 318..360): Camera dives straight into the glowing notification card!
  const diveT = interpolate(frame, [318, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.7, 0, 0.3, 1),
  });

  // Card is centered near (1495, 295); keep transformOrigin on the card and pan it toward screen center (960, 540)
  const stageScale = interpolate(diveT, [0, 1], [1, 7.2]);
  const stageTranslateX = interpolate(diveT, [0, 1], [0, -535]);
  const stageTranslateY = interpolate(diveT, [0, 1], [0, 245]);

  const obsidianSweepOpacity = interpolate(diveT, [0.55, 0.96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subSpring = spring({ frame: Math.max(0, frame - 90), fps, config: BUBBLY_SPRING });
  const card1Spring = spring({ frame: Math.max(0, frame - 52), fps, config: BUBBLY_SPRING });
  const card2Spring = spring({ frame: Math.max(0, frame - 78), fps, config: BUBBLY_SPRING });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BUBBLY_COLORS.warmCream,
        fontFamily: BUBBLY_FONT,
        overflow: "hidden",
      }}
    >
      <CinematicAtmosphere parallaxX={-frame * 0.35} glowCenterX={68} />

      <CameraMotionBlur samples={6} shutterAngle={activeShutter}>
        <AbsoluteFill
          style={{
            transform: `translate(${stageTranslateX}px, ${stageTranslateY}px) scale(${stageScale})`,
            transformOrigin: "1495px 295px",
          }}
        >
          {/* Z-LAYER 1 (Background Depth-of-Field: slightly dimmed & softened 2px blur) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              filter: "blur(2px)",
              opacity: 0.62,
            }}
          >
            <div
              style={{
                position: "absolute",
                right: 650,
                top: 150 + floatY * 0.5,
                backgroundColor: BUBBLY_COLORS.white,
                border: `1.5px solid ${BUBBLY_COLORS.neutral200}`,
                borderRadius: 20,
                padding: "12px 18px",
                fontSize: 15,
                fontWeight: 800,
                color: BUBBLY_COLORS.neutral700,
              }}
            >
              ⚡ 2-Tier Cache · 0ms Load
            </div>
            <div
              style={{
                position: "absolute",
                right: 95,
                bottom: 165 - floatY * 0.45,
                backgroundColor: BUBBLY_COLORS.primaryLight,
                border: `1.5px solid ${BUBBLY_COLORS.primary}`,
                borderRadius: 20,
                padding: "12px 18px",
                fontSize: 15,
                fontWeight: 800,
                color: BUBBLY_COLORS.primaryDark,
              }}
            >
              ✨ 24h Stories · Live Feed
            </div>
          </div>

          {/* Top Brand Header */}
          <div style={{ position: "absolute", top: 56, left: 72 }}>
            <BubblyBrandBadge />
          </div>

          {/* Left Column: Masked 3-Word Tagline ("Instant. Warm. Yours.") locked to 120 BPM */}
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 220,
              width: 720,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <MaskedSlideWord
              delay={6}
              style={{
                backgroundColor: BUBBLY_COLORS.primaryLight,
                border: `1.5px solid ${BUBBLY_COLORS.primary}`,
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 16,
                fontWeight: 800,
                color: BUBBLY_COLORS.primaryDark,
                letterSpacing: 1.4,
              }}
            >
              ✨ CRAFTED FOR DAILY CONNECTION
            </MaskedSlideWord>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <MaskedSlideWord delay={15} style={{ fontSize: 116, fontWeight: 800, letterSpacing: -4.2, lineHeight: 1.02, color: BUBBLY_COLORS.neutral900 }}>
                Instant.
              </MaskedSlideWord>
              <MaskedSlideWord delay={45} style={{ fontSize: 116, fontWeight: 800, letterSpacing: -4.2, lineHeight: 1.02, color: BUBBLY_COLORS.primaryDark }}>
                Warm.
              </MaskedSlideWord>
              <MaskedSlideWord delay={75} style={{ fontSize: 116, fontWeight: 800, letterSpacing: -4.2, lineHeight: 1.02, color: BUBBLY_COLORS.neutral900 }}>
                Yours.
              </MaskedSlideWord>
            </div>

            <div
              style={{
                fontSize: 27,
                fontWeight: 500,
                color: BUBBLY_COLORS.neutral600,
                lineHeight: 1.45,
                maxWidth: 620,
                opacity: subSpring,
                transform: `translateY(${(1 - subSpring) * 20}px)`,
              }}
            >
              Real-time conversations, 24h amber stories, and instant local caching — all in one obsidian-and-honey home.
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 6, opacity: subSpring }}>
              <div
                style={{
                  backgroundColor: BUBBLY_COLORS.neutral900,
                  color: BUBBLY_COLORS.white,
                  padding: "12px 22px",
                  borderRadius: 16,
                  fontSize: 18,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ color: BUBBLY_COLORS.green }}>●</span>
                <span>Socket.IO Live</span>
              </div>
              <div
                style={{
                  backgroundColor: BUBBLY_COLORS.white,
                  border: `1.5px solid ${BUBBLY_COLORS.neutral200}`,
                  color: BUBBLY_COLORS.neutral800,
                  padding: "12px 22px",
                  borderRadius: 16,
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                2-Tier Cache · 0ms Open
              </div>
            </div>
          </div>

          {/* Z-LAYER 2 (Midground Razor-Sharp): Multi-Layer 3D Phone */}
          <div
            style={{
              position: "absolute",
              right: 260,
              top: 120,
              opacity: enterSpring,
            }}
          >
            <PhoneFrame25D
              width={405}
              height={820}
              rotateY={rotateY}
              rotateX={rotateX}
              rotateZ={-2}
              scale={0.95 + enterSpring * 0.11}
              floatY={floatY}
              darkStatusBar
              sheenPos={sheenPos}
            >
              <BubblyHomeScreen frame={frame} />
            </PhoneFrame25D>

            {/* Z-LAYER 3 (Foreground Hero Cards with elevated shadows) */}
            {/* Glowing Notification Card targeted by Match-Cut 2 */}
            <div
              style={{
                position: "absolute",
                right: -180,
                top: 130 + floatY * 1.35,
                backgroundColor: BUBBLY_COLORS.neutral900,
                border: `2px solid ${BUBBLY_COLORS.primary}`,
                borderRadius: 24,
                padding: "18px 22px",
                width: 290,
                boxShadow: "0 28px 56px rgba(28, 25, 23, 0.28)",
                opacity: card1Spring,
                transform: `translateY(${(1 - card1Spring) * 26}px) scale(${0.92 + card1Spring * 0.08})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: BUBBLY_COLORS.primary, letterSpacing: 1 }}>
                  OPTIMISTIC SEND
                </span>
                <span style={{ fontSize: 12.5, fontWeight: 800, color: BUBBLY_COLORS.green }}>✓✓ 0ms</span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: BUBBLY_COLORS.white }}>
                Ready for launch day! 🚀
              </div>
            </div>

            {/* Foreground Card 2 (Bottom Left) */}
            <div
              style={{
                position: "absolute",
                left: -175,
                bottom: 110 - floatY * 1.25,
                backgroundColor: BUBBLY_COLORS.white,
                border: `1.5px solid ${BUBBLY_COLORS.neutral200}`,
                borderRadius: 22,
                padding: "16px 22px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                boxShadow: "0 26px 52px rgba(28, 25, 23, 0.16)",
                opacity: card2Spring,
                transform: `translateY(${(1 - card2Spring) * 26}px) scale(${0.92 + card2Spring * 0.08})`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  backgroundColor: BUBBLY_COLORS.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                🌙
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: BUBBLY_COLORS.neutral900 }}>
                  Focus & Quiet Hours
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: BUBBLY_COLORS.primaryDark }}>
                  Silent send · Zero noise
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>

        {/* Obsidian core takeover completing Match-Cut 2 dive into Scene 3 */}
        {diveT > 0.4 && (
          <AbsoluteFill
            style={{
              backgroundColor: BUBBLY_COLORS.neutral900,
              opacity: obsidianSweepOpacity,
            }}
          />
        )}
      </CameraMotionBlur>
    </AbsoluteFill>
  );
};
