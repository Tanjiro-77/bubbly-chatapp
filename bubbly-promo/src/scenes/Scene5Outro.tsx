import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";
import { BubblyLogoMark } from "../components/BubblyLogo";
import { BUBBLY_SPRING, CinematicAtmosphere, MaskedSlideWord } from "../components/CinematicAtmosphere";

const SPARK_PARTICLES = [
  { angle: 12, dist: 250, size: 7, speed: 1.0, delay: 0 },
  { angle: 38, dist: 310, size: 5, speed: 1.15, delay: 3 },
  { angle: 64, dist: 230, size: 8, speed: 0.9, delay: 5 },
  { angle: 92, dist: 290, size: 6, speed: 1.05, delay: 2 },
  { angle: 118, dist: 260, size: 7, speed: 1.1, delay: 6 },
  { angle: 145, dist: 320, size: 5, speed: 0.95, delay: 4 },
  { angle: 172, dist: 245, size: 8, speed: 1.0, delay: 1 },
  { angle: 204, dist: 295, size: 6, speed: 1.12, delay: 7 },
  { angle: 228, dist: 240, size: 7, speed: 0.92, delay: 3 },
  { angle: 256, dist: 315, size: 5, speed: 1.08, delay: 5 },
  { angle: 284, dist: 265, size: 8, speed: 0.98, delay: 2 },
  { angle: 314, dist: 285, size: 6, speed: 1.1, delay: 4 },
  { angle: 342, dist: 255, size: 7, speed: 1.02, delay: 6 },
  { angle: 48, dist: 350, size: 4.5, speed: 1.2, delay: 8 },
  { angle: 158, dist: 345, size: 4.5, speed: 1.18, delay: 9 },
  { angle: 268, dist: 340, size: 4.5, speed: 1.15, delay: 7 },
] as const;

/**
 * Scene 5 (Frames 1440–1800 / 24–30s @ 60fps, local 0–360):
 * - 3-word beat-synced tagline (1 word per 30 frames: 0, 30, 60)
 * - Climax Logo Burst at f=120 with metallic light sheen sweep & floating particle sparks
 */
export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showLogo = frame >= 120;

  // Enable optical motion blur on the 3-word beat hits & logo burst (0–95, 118–156)
  const activeShutter = frame < 96 || (frame >= 118 && frame < 156) ? 200 : 0;

  // Tagline compression exit right before logo burst (104–120)
  const taglineExitScale = interpolate(frame, [104, 120], [1, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const taglineExitOpacity = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo burst at local 120
  const logoSpring = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: { mass: 0.7, damping: 12, stiffness: 210 },
  });

  const wordmarkSpring = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: BUBBLY_SPRING,
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: BUBBLY_SPRING,
  });

  // Metallic light sheen sweeping across logo mark (145..235)
  const sheenProgress = interpolate(frame, [145, 235], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Gentle orbital halo rotation + dot pulse
  const orbitDeg = interpolate(frame, [120, 360], [0, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotPulse = 1 + Math.sin(Math.max(0, frame - 140) * 0.08) * 0.08;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: showLogo ? BUBBLY_COLORS.warmCream : BUBBLY_COLORS.neutral900,
        fontFamily: BUBBLY_FONT,
        overflow: "hidden",
      }}
    >
      <CinematicAtmosphere dark={!showLogo} glowCenterY={44} />

      <CameraMotionBlur samples={6} shutterAngle={activeShutter}>
        {/* Phase A (0–120): 3-word beat-synced tagline (1 word per 30 frames) */}
        {!showLogo && (
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
              opacity: taglineExitOpacity,
              transform: `scale(${taglineExitScale})`,
            }}
          >
            <MaskedSlideWord
              delay={0}
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 3.5,
                color: BUBBLY_COLORS.primary,
              }}
            >
              EVERY MESSAGE MATTERS
            </MaskedSlideWord>

            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <MaskedSlideWord
                delay={0}
                style={{ fontSize: 112, fontWeight: 800, letterSpacing: -3.8, color: BUBBLY_COLORS.white }}
              >
                Connect.
              </MaskedSlideWord>
              <MaskedSlideWord
                delay={30}
                style={{ fontSize: 112, fontWeight: 800, letterSpacing: -3.8, color: BUBBLY_COLORS.primary }}
              >
                Seamlessly.
              </MaskedSlideWord>
              <MaskedSlideWord
                delay={60}
                style={{ fontSize: 112, fontWeight: 800, letterSpacing: -3.8, color: BUBBLY_COLORS.white }}
              >
                Daily.
              </MaskedSlideWord>
            </div>
          </AbsoluteFill>
        )}

        {/* Phase B (120–360): Clean Bubbly Logo Climax + Metallic Sheen + Floating Sparks */}
        {showLogo && (
          <AbsoluteFill>
            {/* Orbital halo ring + subtle floating particle sparks */}
            <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              <g
                transform={`translate(960 400) rotate(${orbitDeg}) translate(-960 -400)`}
                opacity={logoSpring}
              >
                <circle cx="960" cy="400" r="190" stroke="rgba(245, 158, 11, 0.28)" strokeWidth="2" fill="none" />
                <circle cx="960" cy="400" r="252" stroke="rgba(245, 158, 11, 0.13)" strokeWidth="1.5" fill="none" />
                <circle cx="960" cy="210" r="7" fill={BUBBLY_COLORS.primary} />
                <circle cx="1150" cy="400" r="6" fill={BUBBLY_COLORS.accent} />
                <circle cx="770" cy="400" r="5" fill={BUBBLY_COLORS.primaryDark} />
              </g>

              {/* Floating golden particle sparks radiating from logo burst */}
              {SPARK_PARTICLES.map((p, idx) => {
                const localAge = Math.max(0, frame - (122 + p.delay));
                const burstProg = interpolate(localAge, [0, 75], [0.25, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
                const drift = localAge * 0.35 * p.speed;
                const rad = (p.angle * Math.PI) / 180;
                const px = 960 + Math.cos(rad) * (p.dist * burstProg + drift);
                const py = 400 + Math.sin(rad) * (p.dist * burstProg * 0.78) - localAge * 0.22;
                const sparkOpacity = interpolate(localAge, [0, 12, 180, 238], [0, 0.85, 0.65, 0.15], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <circle
                    key={idx}
                    cx={px}
                    cy={py}
                    r={p.size}
                    fill={idx % 2 === 0 ? BUBBLY_COLORS.primary : BUBBLY_COLORS.accent}
                    opacity={sparkOpacity}
                  />
                );
              })}
            </svg>

            <AbsoluteFill
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Logo Mark with Metallic Sheen */}
              <div
                style={{
                  marginTop: -42,
                  opacity: logoSpring,
                  transform: `scale(${0.6 + logoSpring * 0.4})`,
                }}
              >
                <BubblyLogoMark
                  size={236}
                  dotScale={dotPulse}
                  sheenProgress={frame >= 145 && frame <= 235 ? sheenProgress : -1}
                />
              </div>

              {/* Bold Wordmark + Version Pill */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  marginTop: 28,
                  opacity: wordmarkSpring,
                  transform: `translateY(${(1 - wordmarkSpring) * 28}px)`,
                }}
              >
                <span
                  style={{
                    fontSize: 88,
                    fontWeight: 800,
                    letterSpacing: 8,
                    color: BUBBLY_COLORS.neutral900,
                  }}
                >
                  BUBBLY
                </span>
                <span
                  style={{
                    backgroundColor: BUBBLY_COLORS.primary,
                    color: BUBBLY_COLORS.neutral900,
                    fontSize: 20,
                    fontWeight: 800,
                    padding: "8px 18px",
                    borderRadius: 999,
                    letterSpacing: 1,
                  }}
                >
                  V4.2.1
                </span>
              </div>

              {/* Subtitle & Store CTA */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 24,
                  marginTop: 14,
                  opacity: ctaSpring,
                  transform: `translateY(${(1 - ctaSpring) * 22}px)`,
                }}
              >
                <div style={{ fontSize: 28, fontWeight: 500, color: BUBBLY_COLORS.neutral500 }}>
                  Real-time messages, 24h stories & crystal voice calls.
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 14,
                    backgroundColor: BUBBLY_COLORS.neutral900,
                    color: BUBBLY_COLORS.white,
                    padding: "16px 34px",
                    borderRadius: 999,
                    fontSize: 22,
                    fontWeight: 700,
                    boxShadow: "0 18px 36px rgba(28, 25, 23, 0.16)",
                  }}
                >
                  <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: BUBBLY_COLORS.primary }} />
                  <span>Now Launching on iOS & Android</span>
                </div>
              </div>
            </AbsoluteFill>
          </AbsoluteFill>
        )}
      </CameraMotionBlur>
    </AbsoluteFill>
  );
};
