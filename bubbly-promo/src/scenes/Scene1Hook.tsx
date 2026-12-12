import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";
import { BubblyBrandBadge } from "../components/BubblyLogo";
import { BUBBLY_SPRING, CinematicAtmosphere, MaskedSlideWord } from "../components/CinematicAtmosphere";

/**
 * Scene 1 (Frames 0–240 / 0–4s @ 60fps):
 * Strict 120 BPM beat-synced masked kinetic hook + Match-Cut 1 into Scene 2's 3D phone.
 *
 * Beat grid:
 * - f=0:   "Chats."
 * - f=15:  "Calls."
 * - f=30:  "Stories."
 * - f=60:  "One Warm Home."
 * - f=120: "Meet Bubbly." + chips (135, 150, 165, 180)
 * - f=210–240: Honey pill expands & morphs into Scene 2's 3D phone chassis
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase1 = frame < 60;
  const isPhase2 = frame >= 60 && frame < 120;
  const isPhase3 = frame >= 120;

  // Enable optical motion blur during fast kinetic pops and the 210–240 match-cut zoom
  const activeShutter =
    frame < 46 || (frame >= 58 && frame < 96) || (frame >= 118 && frame < 150) || frame >= 206
      ? 200
      : 0;

  // Match-Cut 1 (f=210..240): "Bubbly." honey pill zooms & morphs into the 3D phone silhouette on the right
  const matchT = interpolate(frame, [210, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  const uiFadeDuringMatch = interpolate(frame, [210, 224], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneMorphWidth = interpolate(matchT, [0, 1], [540, 405]);
  const phoneMorphHeight = interpolate(matchT, [0, 1], [176, 820]);
  const phoneMorphRadius = interpolate(matchT, [0, 1], [32, 54]);
  const phoneMorphX = interpolate(matchT, [0, 1], [0, 305]);
  const phoneMorphY = interpolate(matchT, [0, 1], [0, 12]);
  const phoneMorphRotateY = interpolate(matchT, [0, 1], [0, -18]);
  const phoneMorphRotateX = interpolate(matchT, [0, 1], [0, 8]);
  const phoneMorphBgOpacity = interpolate(matchT, [0.1, 0.52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bubblyWordOpacity = interpolate(matchT, [0, 0.28], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle 120 BPM beat ring (every 30 frames)
  const beatProgress = (frame % 30) / 30;
  const beatRingScale = interpolate(beatProgress, [0, 1], [0.94, 1.15], {
    easing: Easing.out(Easing.cubic),
  });
  const beatRingOpacity = interpolate(beatProgress, [0, 1], [0.25, 0.04]);

  const chips = [
    { icon: "⚡", label: "Instant Sync", delay: 135 },
    { icon: "📞", label: "HD Calls", delay: 150 },
    { icon: "🌐", label: "AI Translate", delay: 165 },
    { icon: "🔒", label: "Secret Vault", delay: 180 },
  ];

  const meetSpring = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: BUBBLY_SPRING,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isPhase3 ? BUBBLY_COLORS.warmCream : BUBBLY_COLORS.neutral900,
        fontFamily: BUBBLY_FONT,
        overflow: "hidden",
      }}
    >
      <CinematicAtmosphere dark={!isPhase3} />

      {/* 120 BPM pulse ring */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <circle
          cx="960"
          cy="540"
          r="350"
          stroke={BUBBLY_COLORS.primary}
          strokeWidth="2"
          fill="none"
          opacity={beatRingOpacity * uiFadeDuringMatch}
          transform={`translate(960 540) scale(${beatRingScale}) translate(-960 -540)`}
        />
      </svg>

      {/* Top persistent brand badge */}
      <div style={{ position: "absolute", top: 56, left: 72, zIndex: 10 }}>
        <BubblyBrandBadge dark={!isPhase3} />
      </div>

      <CameraMotionBlur samples={6} shutterAngle={activeShutter}>
        {/* Phase 1 (0–60): Beat-synced masked slide-up words */}
        {isPhase1 && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 48,
            }}
          >
            <MaskedSlideWord delay={0} style={{ fontSize: 132, fontWeight: 800, letterSpacing: -4.5, color: BUBBLY_COLORS.white }}>
              Chats.
            </MaskedSlideWord>
            <MaskedSlideWord delay={15} style={{ fontSize: 132, fontWeight: 800, letterSpacing: -4.5, color: BUBBLY_COLORS.primary }}>
              Calls.
            </MaskedSlideWord>
            <MaskedSlideWord delay={30} style={{ fontSize: 132, fontWeight: 800, letterSpacing: -4.5, color: BUBBLY_COLORS.accentLight }}>
              Stories.
            </MaskedSlideWord>
          </AbsoluteFill>
        )}

        {/* Phase 2 (60–120): One Warm Home */}
        {isPhase2 && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <MaskedSlideWord
              delay={60}
              style={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: 3.5,
                color: BUBBLY_COLORS.primary,
                textTransform: "uppercase",
              }}
            >
              STOP SWITCHING APPS
            </MaskedSlideWord>
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <MaskedSlideWord delay={68} style={{ fontSize: 136, fontWeight: 800, letterSpacing: -4.5, color: BUBBLY_COLORS.white }}>
                One
              </MaskedSlideWord>
              <MaskedSlideWord delay={75} style={{ fontSize: 136, fontWeight: 800, letterSpacing: -4.5, color: BUBBLY_COLORS.white }}>
                Warm
              </MaskedSlideWord>
              <MaskedSlideWord delay={90} style={{ fontSize: 136, fontWeight: 800, letterSpacing: -4.5, color: BUBBLY_COLORS.primary }}>
                Home.
              </MaskedSlideWord>
            </div>
          </AbsoluteFill>
        )}

        {/* Phase 3 (120–240): Meet Bubbly + Match-Cut Pill -> 3D Phone Chassis */}
        {isPhase3 && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
            }}
          >
            <div style={{ opacity: uiFadeDuringMatch }}>
              <MaskedSlideWord
                delay={120}
                style={{
                  backgroundColor: BUBBLY_COLORS.neutral900,
                  color: BUBBLY_COLORS.primaryLight,
                  padding: "10px 22px",
                  borderRadius: 999,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: 1.2,
                }}
              >
                ● FLAGSHIP MESSENGER · V4.2.1
              </MaskedSlideWord>
            </div>

            {/* Hero Row: "Meet" + morphing honey pill */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
              <div style={{ opacity: uiFadeDuringMatch }}>
                <MaskedSlideWord
                  delay={120}
                  style={{
                    fontSize: 148,
                    fontWeight: 800,
                    letterSpacing: -5,
                    color: BUBBLY_COLORS.neutral900,
                    lineHeight: 1,
                  }}
                >
                  Meet
                </MaskedSlideWord>
              </div>

              {/* Morphing Pill -> 3D Phone Chassis */}
              <div
                style={{
                  width: phoneMorphWidth,
                  height: phoneMorphHeight,
                  borderRadius: phoneMorphRadius,
                  backgroundColor: BUBBLY_COLORS.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                  transform: `perspective(1550px) translate(${phoneMorphX}px, ${phoneMorphY}px) rotateY(${phoneMorphRotateY}deg) rotateX(${phoneMorphRotateX}deg) scale(${0.86 + meetSpring * 0.14})`,
                  border: matchT > 0.15 ? `${2 + matchT * 10}px solid #1c1917` : "none",
                  boxShadow: "0 26px 60px rgba(28, 25, 23, 0.2)",
                }}
              >
                <span
                  style={{
                    fontSize: 148,
                    fontWeight: 800,
                    letterSpacing: -5,
                    color: BUBBLY_COLORS.neutral900,
                    opacity: bubblyWordOpacity,
                    whiteSpace: "nowrap",
                  }}
                >
                  Bubbly.
                </span>

                {/* Obsidian screen core emerging during match-cut */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: BUBBLY_COLORS.neutral900,
                    opacity: phoneMorphBgOpacity,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "86%",
                      height: "70%",
                      marginTop: 80,
                      borderRadius: 28,
                      backgroundColor: BUBBLY_COLORS.white,
                      opacity: phoneMorphBgOpacity,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 4 Beat-Synced Feature Chips */}
            <div style={{ display: "flex", gap: 16, opacity: uiFadeDuringMatch }}>
              {chips.map((chip) => {
                const chipSpring = spring({
                  frame: Math.max(0, frame - chip.delay),
                  fps,
                  config: BUBBLY_SPRING,
                });
                return (
                  <div
                    key={chip.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      backgroundColor: BUBBLY_COLORS.white,
                      border: `2px solid ${BUBBLY_COLORS.neutral200}`,
                      padding: "14px 24px",
                      borderRadius: 999,
                      fontSize: 22,
                      fontWeight: 700,
                      color: BUBBLY_COLORS.neutral900,
                      opacity: chipSpring,
                      transform: `translateY(${(1 - chipSpring) * 30}px) scale(${0.88 + chipSpring * 0.12})`,
                      boxShadow: "0 10px 24px rgba(28, 25, 23, 0.06)",
                    }}
                  >
                    <span>{chip.icon}</span>
                    <span>{chip.label}</span>
                  </div>
                );
              })}
            </div>
          </AbsoluteFill>
        )}
      </CameraMotionBlur>
    </AbsoluteFill>
  );
};
