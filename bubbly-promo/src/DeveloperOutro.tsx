import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { BUBBLY_COLORS, BUBBLY_FONT } from "./theme";
import { BubblyBrandBadge, BubblyLogoMark } from "./components/BubblyLogo";
import { BUBBLY_SPRING, CinematicAtmosphere, MaskedSlideWord } from "./components/CinematicAtmosphere";

const FLOATING_PARTICLES = [
  { x: 240, y: 210, r: 4.5, speedX: 0.22, speedY: -0.18, phase: 0.2 },
  { x: 420, y: 820, r: 6.0, speedX: 0.16, speedY: -0.26, phase: 1.4 },
  { x: 1580, y: 260, r: 5.0, speedX: -0.2, speedY: -0.22, phase: 2.1 },
  { x: 1690, y: 740, r: 6.5, speedX: -0.15, speedY: -0.19, phase: 0.8 },
  { x: 1380, y: 170, r: 4.0, speedX: 0.18, speedY: -0.24, phase: 3.1 },
  { x: 560, y: 160, r: 5.5, speedX: -0.14, speedY: -0.16, phase: 2.7 },
  { x: 1480, y: 890, r: 5.0, speedX: 0.12, speedY: -0.25, phase: 1.9 },
  { x: 310, y: 540, r: 4.5, speedX: 0.19, speedY: -0.2, phase: 4.0 },
  { x: 1640, y: 490, r: 5.5, speedX: -0.18, speedY: -0.21, phase: 3.5 },
  { x: 960, y: 130, r: 4.0, speedX: 0.1, speedY: -0.17, phase: 2.4 },
] as const;

/**
 * DeveloperOutro (1920x1080 @ 60fps, 360 frames = 6 seconds):
 * Seamless obsidian-and-honey outro featuring Arnav Khari from frontend/app/(main)/about.tsx.
 *
 * 120 BPM Beat-Locked Choreography:
 * - 0–45   (0–0.75s): 3D glassmorphic "Built By" card slides in with subtle motion blur
 * - 45–150 (0.75–2.5s): Developer photo pops into glowing honey-gold ring + sheen sweep,
 *                       role & name reveal via masked slide-up typography
 * - 150–300 (2.5–5.0s): 1-line bio reveals underneath with continuous 3D float & drifting particles
 * - 300–360 (5.0–6.0s): Clean fade/zoom out to obsidian black
 */
export const DeveloperOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Motion blur during initial card slide-in (0–45) and closing zoom-out (300–350)
  const activeShutter = frame < 45 || (frame >= 300 && frame < 350) ? 180 : 0;

  // Frames 0–45: 3D glassmorphic card entrance
  const cardSpring = spring({
    frame,
    fps,
    config: BUBBLY_SPRING,
  });
  const cardSlideX = interpolate(cardSpring, [0, 1], [-220, 0]);

  // Continuous gentle 3D floating motion
  const floatY = Math.sin(frame * 0.032) * 7;
  const floatRotateY = interpolate(frame, [0, 360], [-8, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) + Math.sin(frame * 0.022) * 1.8;
  const floatRotateX = 4 + Math.cos(frame * 0.025) * 1.4;

  // Frames 45–150: Developer photo pop inside glowing honey-gold ring + light sheen sweep
  const photoSpring = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { mass: 0.7, damping: 12, stiffness: 210 },
  });
  const photoSheenX = interpolate(frame, [72, 138], [-120, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Stack tags entrance at beat 120
  const tagsSpring = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: BUBBLY_SPRING,
  });

  // Frames 150–300: 1-line bio masked reveal at beat 150
  const bioDividerSpring = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: BUBBLY_SPRING,
  });

  // Frames 300–360: Clean fade & zoom out to obsidian black
  const outroT = interpolate(frame, [300, 354], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const outroScale = interpolate(outroT, [0, 1], [1, 0.9]);
  const outroOpacity = interpolate(outroT, [0, 1], [1, 0]);
  const blackFadeOverlay = interpolate(frame, [320, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle honey ring orbit
  const ringAngle = interpolate(frame, [45, 360], [0, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BUBBLY_COLORS.neutral900,
        fontFamily: BUBBLY_FONT,
        overflow: "hidden",
      }}
    >
      {/* Matching obsidian-and-honey atmosphere + parallax dot-grid + 2% film grain */}
      <CinematicAtmosphere dark parallaxX={-frame * 0.22} glowCenterX={52} glowCenterY={48} />

      {/* Drifting golden ambient particles */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: outroOpacity }}
      >
        {FLOATING_PARTICLES.map((p, idx) => {
          const px = p.x + frame * p.speedX + Math.sin(frame * 0.03 + p.phase) * 14;
          const py = p.y + frame * p.speedY;
          const pOpacity =
            (0.28 + 0.35 * Math.abs(Math.sin(frame * 0.04 + p.phase))) *
            interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
          return (
            <circle
              key={idx}
              cx={px}
              cy={py}
              r={p.r}
              fill={idx % 2 === 0 ? BUBBLY_COLORS.primary : BUBBLY_COLORS.accent}
              opacity={pOpacity}
            />
          );
        })}
      </svg>

      {/* Top persistent brand badge matching BubblyLaunch */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 72,
          zIndex: 20,
          opacity: outroOpacity,
        }}
      >
        <BubblyBrandBadge dark />
      </div>

      <CameraMotionBlur samples={6} shutterAngle={activeShutter}>
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: outroOpacity,
            transform: `scale(${outroScale})`,
          }}
        >
          {/* 3D Glassmorphic "Built By" Card */}
          <div
            style={{
              position: "relative",
              width: 1260,
              borderRadius: 42,
              transform: `perspective(1550px) translate3d(${cardSlideX}px, ${floatY}px, 0) rotateY(${floatRotateY}deg) rotateX(${floatRotateX}deg)`,
              transformStyle: "preserve-3d",
              opacity: cardSpring,
            }}
          >
            {/* 3D Extruded Back Depth Plate */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 42,
                background: "linear-gradient(145deg, #44403c 0%, #1c1917 65%)",
                transform: "translate3d(14px, 14px, -22px)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            />

            {/* Main Glassmorphic Card Surface */}
            <div
              style={{
                position: "relative",
                borderRadius: 42,
                background: "linear-gradient(145deg, rgba(41, 37, 36, 0.88) 0%, rgba(20, 18, 16, 0.94) 100%)",
                border: "1.5px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 44px 90px rgba(0, 0, 0, 0.55)",
                padding: "56px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 36,
                overflow: "hidden",
              }}
            >
              {/* Subtle top-right amber accent rim */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: "linear-gradient(90deg, rgba(245,158,11,0) 0%, #f59e0b 45%, #fde047 65%, rgba(245,158,11,0) 100%)",
                }}
              />

              {/* Card Header Row: BUILT BY + Bubbly Mini Mark */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      backgroundColor: "rgba(245, 158, 11, 0.14)",
                      border: "1.5px solid rgba(245, 158, 11, 0.42)",
                      borderRadius: 999,
                      padding: "8px 20px",
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 999,
                        backgroundColor: BUBBLY_COLORS.primary,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 2.2,
                        color: BUBBLY_COLORS.primary,
                      }}
                    >
                      BUILT BY
                    </span>
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.52)" }}>
                    Bubbly v4.2.1 · Connect Beyond Messages
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <BubblyLogoMark size={42} />
                </div>
              </div>

              {/* Center Row: Glowing Honey-Gold Portrait Ring + Name & Role */}
              <div style={{ display: "flex", alignItems: "center", gap: 52 }}>
                {/* Portrait with Glowing Honey-Gold Ring + Light Sheen Sweep */}
                <div
                  style={{
                    position: "relative",
                    width: 286,
                    height: 286,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: photoSpring,
                    transform: `scale(${0.72 + photoSpring * 0.28})`,
                  }}
                >
                  {/* Orbital honey ring */}
                  <svg
                    width="320"
                    height="320"
                    viewBox="0 0 320 320"
                    style={{
                      position: "absolute",
                      pointerEvents: "none",
                      transform: `rotate(${ringAngle}deg)`,
                    }}
                  >
                    <circle
                      cx="160"
                      cy="160"
                      r="152"
                      stroke="rgba(250, 204, 21, 0.36)"
                      strokeWidth="2"
                      strokeDasharray="18 10"
                      fill="none"
                    />
                    <circle cx="160" cy="8" r="5" fill={BUBBLY_COLORS.accent} />
                  </svg>

                  {/* Honey-Gold Gradient Frame */}
                  <div
                    style={{
                      width: 268,
                      height: 268,
                      borderRadius: 999,
                      padding: 6,
                      background: "linear-gradient(135deg, #fde047 0%, #f59e0b 52%, #ea580c 100%)",
                      boxShadow: "0 20px 50px rgba(245, 158, 11, 0.28)",
                      boxSizing: "border-box",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 999,
                        overflow: "hidden",
                        position: "relative",
                        backgroundColor: BUBBLY_COLORS.neutral900,
                      }}
                    >
                      <Img
                        src={staticFile("developer-photo.png")}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "48% 8%",
                        }}
                      />

                      {/* Light sheen sweep across portrait */}
                      {frame >= 72 && frame <= 138 && (
                        <div
                          style={{
                            position: "absolute",
                            top: -40,
                            bottom: -40,
                            left: `${photoSheenX}%`,
                            width: 78,
                            background:
                              "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,251,235,0.48) 50%, rgba(255,255,255,0) 100%)",
                            transform: "rotate(22deg)",
                            pointerEvents: "none",
                          }}
                        />
                      )}
                    </div>

                    {/* Verified Seal Badge */}
                    <div
                      style={{
                        position: "absolute",
                        right: 12,
                        bottom: 12,
                        width: 44,
                        height: 44,
                        borderRadius: 999,
                        backgroundColor: BUBBLY_COLORS.neutral900,
                        border: `2.5px solid ${BUBBLY_COLORS.primary}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: BUBBLY_COLORS.accent,
                        fontSize: 20,
                        fontWeight: 900,
                      }}
                    >
                      ✓
                    </div>
                  </div>
                </div>

                {/* Right Text Block: Role, Name, Tech Tags */}
                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
                  <MaskedSlideWord
                    delay={60}
                    style={{
                      display: "inline-block",
                      backgroundColor: BUBBLY_COLORS.primary,
                      color: BUBBLY_COLORS.neutral900,
                      padding: "6px 16px",
                      borderRadius: 999,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                    }}
                  >
                    CREATOR & ARCHITECT
                  </MaskedSlideWord>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 22 }}>
                    <MaskedSlideWord
                      delay={90}
                      style={{
                        fontSize: 82,
                        fontWeight: 800,
                        letterSpacing: -3,
                        color: BUBBLY_COLORS.white,
                        lineHeight: 1.02,
                      }}
                    >
                      Arnav
                    </MaskedSlideWord>
                    <MaskedSlideWord
                      delay={102}
                      style={{
                        fontSize: 82,
                        fontWeight: 800,
                        letterSpacing: -3,
                        color: BUBBLY_COLORS.primary,
                        lineHeight: 1.02,
                      }}
                    >
                      Khari
                    </MaskedSlideWord>
                  </div>

                  {/* Stack Pills from about.tsx */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 12,
                      marginTop: 4,
                      opacity: tagsSpring,
                      transform: `translateY(${(1 - tagsSpring) * 16}px)`,
                    }}
                  >
                    {[
                      { label: "Full-Stack", emerald: false },
                      { label: "Expo + Agora", emerald: false },
                      { label: "X25519 E2EE", emerald: true },
                    ].map((tag) => (
                      <div
                        key={tag.label}
                        style={{
                          padding: "8px 18px",
                          borderRadius: 999,
                          fontSize: 16,
                          fontWeight: 700,
                          backgroundColor: tag.emerald
                            ? "rgba(34, 197, 94, 0.14)"
                            : "rgba(255, 255, 255, 0.08)",
                          border: tag.emerald
                            ? "1.5px solid rgba(34, 197, 94, 0.4)"
                            : "1.5px solid rgba(255, 255, 255, 0.15)",
                          color: tag.emerald ? "#86efac" : "rgba(255, 255, 255, 0.9)",
                        }}
                      >
                        {tag.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Frames 150–300: Short 1-Line Bio Reveal */}
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div
                  style={{
                    height: 1.5,
                    width: `${bioDividerSpring * 100}%`,
                    background:
                      "linear-gradient(90deg, rgba(245,158,11,0.75) 0%, rgba(255,255,255,0.14) 70%, rgba(255,255,255,0) 100%)",
                  }}
                />

                <MaskedSlideWord
                  delay={150}
                  style={{
                    fontSize: 27,
                    fontWeight: 500,
                    color: "rgba(255, 255, 255, 0.84)",
                    letterSpacing: -0.3,
                    lineHeight: 1.35,
                  }}
                >
                  End-to-end encrypted real-time chat, Agora HD calling, and tactile native craft.
                </MaskedSlideWord>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </CameraMotionBlur>

      {/* Final fade to deep obsidian black (frames 320–360) */}
      {frame >= 320 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#090807",
            opacity: blackFadeOverlay,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
