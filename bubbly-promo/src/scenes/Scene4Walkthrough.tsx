import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";
import { PhoneFrame25D } from "../components/PhoneFrame25D";
import {
  BubblyCallScreen,
  BubblyChatScreen,
  BubblyVaultScreen,
} from "../components/MockupScreens";
import { AnimatedCursor, CursorWaypoint } from "../components/AnimatedCursor";
import { BubblyBrandBadge } from "../components/BubblyLogo";
import { BUBBLY_SPRING, CinematicAtmosphere, MaskedSlideWord } from "../components/CinematicAtmosphere";

/**
 * Scene 4 (Frames 900–1440 / 15–24s @ 60fps, local 0–540):
 * Interactive 3D walkthrough locked to 120 BPM beats:
 * - Whip-pan entry (0–22) with motion blur
 * - Click 1 (f=90): 1-Tap AI Translate
 * - Click 2 (f=270): Secret Chat Vault (switches at f=180, PIN half-beats 210/225/240/255)
 * - Click 3 (f=450): HD Agora Calls
 * - Match-Cut 4 (f=510–540): Radial golden shockwave clearing into Scene 5
 */
export const Scene4Walkthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const click1Frame = 90;
  const click2Frame = 270;
  const click3Frame = 450;

  // Motion blur during whip-pan arrival (0–24) and final shockwave transition (505–540)
  const activeShutter = frame < 24 || frame >= 505 ? 240 : 0;

  // Match-Cut 3 whip-pan entry from right (+1920 -> 0)
  const whipInX = interpolate(frame, [0, 22], [1920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Active phone screen index
  const screenMode: 0 | 1 | 2 =
    frame < 180 ? 0 : frame < click3Frame ? 1 : 2;

  // Highlighted feature card index follows cursor target
  const activeCard: 0 | 1 | 2 =
    frame < 230 ? 0 : frame < 410 ? 1 : 2;

  // Feature 2 PIN fill on half-beats (210, 225, 240, 255)
  const vaultPinCount =
    frame < 210 ? 0 : frame < 225 ? 1 : frame < 240 ? 2 : frame < 255 ? 3 : 4;

  const isTranslated = frame >= click1Frame + 4;
  const isVaultUnlocked = frame >= click2Frame + 18;

  // 3D phone motion & diagonal glass sheen
  const enterSpring = spring({ frame, fps, config: BUBBLY_SPRING });
  const floatY = Math.sin(frame * 0.035) * 9;
  const sheenPos = interpolate(frame, [30, 500], [-0.4, 1.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rotateY = interpolate(
    frame,
    [0, 180, 270, 450, 540],
    [-16, -12, -8, -15, -13],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Micro-bounce on feature transitions
  const swapBounce =
    frame >= click3Frame
      ? spring({ frame: Math.max(0, frame - click3Frame), fps, config: BUBBLY_SPRING })
      : frame >= 180
        ? spring({ frame: Math.max(0, frame - 180), fps, config: BUBBLY_SPRING })
        : 1;

  // Cursor waypoints aligned precisely to hero action pills at x=705
  const waypoints: CursorWaypoint[] = [
    { frame: 18, x: 960, y: 740 },
    { frame: 74, x: 705, y: 495 },
    { frame: 190, x: 705, y: 495 },
    { frame: 252, x: 705, y: 643 },
    { frame: 380, x: 705, y: 643 },
    { frame: 432, x: 705, y: 791 },
    { frame: 510, x: 705, y: 791 },
  ];

  const cursorOpacity = interpolate(frame, [18, 32, 496, 514], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Match-Cut 4 (local 510..540): Radial golden shockwave burst from button -> clears screen into Scene 5
  const shockT = interpolate(frame, [510, 540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
  });
  const shockRadius = interpolate(shockT, [0, 1], [10, 2400]);
  const shockFillOpacity = interpolate(shockT, [0.35, 0.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const features = [
    {
      index: 0 as const,
      badge: "AI TRANSLATE",
      title: "1-Tap Message Translation",
      desc: "Read any language inline without leaving your chat.",
      cta: isTranslated ? "Translated ✓" : "Translate Chat",
      clickFrame: click1Frame,
      icon: "🌐",
    },
    {
      index: 1 as const,
      badge: "SECRET VAULT",
      title: "4-Digit PIN & E2EE Lock",
      desc: "Hide sensitive conversations behind TweetNaCl encryption.",
      cta: isVaultUnlocked ? "Unlocked ✓" : "Unlock Vault",
      clickFrame: click2Frame,
      icon: "🔐",
    },
    {
      index: 2 as const,
      badge: "HD AGORA CALLS",
      title: "Crystal Voice & Video",
      desc: "Low-latency calls with acoustic rings & smart audio handoff.",
      cta: screenMode === 2 ? "Connected ●" : "Start HD Call",
      clickFrame: click3Frame,
      icon: "📞",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BUBBLY_COLORS.warmCream,
        fontFamily: BUBBLY_FONT,
        overflow: "hidden",
      }}
    >
      <CinematicAtmosphere parallaxX={whipInX * 0.2} glowCenterX={72} />

      <CameraMotionBlur samples={6} shutterAngle={activeShutter}>
        <AbsoluteFill style={{ transform: `translateX(${whipInX}px)` }}>
          {/* Z-LAYER 1 (Background Depth-of-Field chips, blur 2px) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              filter: "blur(2px)",
              opacity: 0.58,
            }}
          >
            <div
              style={{
                position: "absolute",
                right: 675,
                top: 170 + floatY * 0.6,
                backgroundColor: BUBBLY_COLORS.white,
                border: `1.5px solid ${BUBBLY_COLORS.neutral200}`,
                borderRadius: 18,
                padding: "10px 16px",
                fontSize: 14,
                fontWeight: 800,
                color: BUBBLY_COLORS.neutral600,
              }}
            >
              🌐 Neural Translate · 40+ Languages
            </div>
            <div
              style={{
                position: "absolute",
                right: 110,
                top: 155 - floatY * 0.5,
                backgroundColor: BUBBLY_COLORS.primaryLight,
                border: `1.5px solid ${BUBBLY_COLORS.primary}`,
                borderRadius: 18,
                padding: "10px 16px",
                fontSize: 14,
                fontWeight: 800,
                color: BUBBLY_COLORS.primaryDark,
              }}
            >
              🔒 TweetNaCl 256-Bit E2EE
            </div>
          </div>

          {/* Top Brand Header */}
          <div style={{ position: "absolute", top: 52, left: 72 }}>
            <BubblyBrandBadge />
          </div>

          {/* Left Column: Masked Kinetic Headline */}
          <div style={{ position: "absolute", left: 100, top: 144, width: 740 }}>
            <MaskedSlideWord
              delay={6}
              style={{
                backgroundColor: BUBBLY_COLORS.neutral900,
                color: BUBBLY_COLORS.primary,
                padding: "7px 16px",
                borderRadius: 999,
                fontSize: 13.5,
                fontWeight: 800,
                letterSpacing: 1.4,
                marginBottom: 16,
              }}
            >
              POWERED BY BUBBLY V4.2.1
            </MaskedSlideWord>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
              <MaskedSlideWord delay={10} style={{ fontSize: 64, fontWeight: 800, letterSpacing: -2.4, color: BUBBLY_COLORS.neutral900, lineHeight: 1.04 }}>
                Tap
              </MaskedSlideWord>
              <MaskedSlideWord delay={15} style={{ fontSize: 64, fontWeight: 800, letterSpacing: -2.4, color: BUBBLY_COLORS.neutral900, lineHeight: 1.04 }}>
                into
              </MaskedSlideWord>
              <MaskedSlideWord delay={20} style={{ fontSize: 64, fontWeight: 800, letterSpacing: -2.4, color: BUBBLY_COLORS.primaryDark, lineHeight: 1.04 }}>
                every
              </MaskedSlideWord>
              <MaskedSlideWord delay={25} style={{ fontSize: 64, fontWeight: 800, letterSpacing: -2.4, color: BUBBLY_COLORS.neutral900, lineHeight: 1.04 }}>
                conversation.
              </MaskedSlideWord>
            </div>
          </div>

          {/* Foreground Z-Layer: 3 Interactive Hero Feature Cards */}
          {features.map((feat) => {
            const isActive = activeCard === feat.index;
            const rowTop = 430 + feat.index * 148;
            const rowEntrance = spring({
              frame: Math.max(0, frame - (12 + feat.index * 8)),
              fps,
              config: BUBBLY_SPRING,
            });

            const btnPressScale =
              frame >= feat.clickFrame - 4 && frame <= feat.clickFrame + 16
                ? interpolate(frame, [feat.clickFrame - 4, feat.clickFrame + 4, feat.clickFrame + 16], [1, 0.92, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;

            return (
              <div
                key={feat.badge}
                style={{
                  position: "absolute",
                  left: 100,
                  top: rowTop,
                  width: 720,
                  height: 126,
                  borderRadius: 26,
                  backgroundColor: isActive ? BUBBLY_COLORS.neutral900 : BUBBLY_COLORS.white,
                  border: isActive
                    ? `2px solid ${BUBBLY_COLORS.primary}`
                    : `1.5px solid ${BUBBLY_COLORS.neutral200}`,
                  padding: "0 26px",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 18,
                  boxShadow: isActive
                    ? "0 24px 48px rgba(28, 25, 23, 0.18)"
                    : "0 8px 20px rgba(28, 25, 23, 0.04)",
                  opacity: rowEntrance,
                  transform: `translateX(${(1 - rowEntrance) * -36}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18, flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 18,
                      backgroundColor: isActive ? BUBBLY_COLORS.primary : BUBBLY_COLORS.primaryLight,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 26,
                      flexShrink: 0,
                    }}
                  >
                    {feat.icon}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 11.5,
                        fontWeight: 800,
                        letterSpacing: 1.2,
                        color: isActive ? BUBBLY_COLORS.primary : BUBBLY_COLORS.primaryDark,
                      }}
                    >
                      {feat.badge}
                    </div>
                    <div
                      style={{
                        fontSize: 23,
                        fontWeight: 800,
                        color: isActive ? BUBBLY_COLORS.white : BUBBLY_COLORS.neutral900,
                        letterSpacing: -0.5,
                        marginTop: 2,
                      }}
                    >
                      {feat.title}
                    </div>
                    <div
                      style={{
                        fontSize: 14.5,
                        color: isActive ? "rgba(255,255,255,0.68)" : BUBBLY_COLORS.neutral500,
                        marginTop: 3,
                      }}
                    >
                      {feat.desc}
                    </div>
                  </div>
                </div>

                {/* Hero Feature Button targeted by cursor at x=705 */}
                <div
                  style={{
                    width: 176,
                    height: 52,
                    borderRadius: 999,
                    backgroundColor: isActive ? BUBBLY_COLORS.primary : BUBBLY_COLORS.neutral100,
                    color: isActive ? BUBBLY_COLORS.neutral900 : BUBBLY_COLORS.neutral700,
                    fontSize: 15,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transform: `scale(${btnPressScale})`,
                    border: isActive ? `2px solid ${BUBBLY_COLORS.accent}` : `1px solid ${BUBBLY_COLORS.neutral200}`,
                  }}
                >
                  {feat.cta}
                </div>
              </div>
            );
          })}

          {/* Midground Z-Layer (Razor-Sharp): Tilted 3D Phone */}
          <div
            style={{
              position: "absolute",
              right: 255,
              top: 130,
              opacity: enterSpring,
              transform: `scale(${0.93 + swapBounce * 0.07})`,
            }}
          >
            <PhoneFrame25D
              width={405}
              height={820}
              rotateY={rotateY}
              rotateX={6}
              rotateZ={-1.5}
              scale={1.04}
              floatY={floatY}
              darkStatusBar={screenMode !== 1}
              sheenPos={sheenPos}
            >
              {screenMode === 0 && (
                <BubblyChatScreen
                  frame={frame}
                  translateClickFrame={click1Frame}
                  highlightTranslateBtn={!isTranslated && frame >= 60}
                />
              )}
              {screenMode === 1 && (
                <BubblyVaultScreen
                  frame={frame}
                  unlockClickFrame={click2Frame}
                  pinCount={vaultPinCount}
                />
              )}
              {screenMode === 2 && <BubblyCallScreen frame={frame - click3Frame} />}
            </PhoneFrame25D>

            {/* Foreground Live Status Callout Card */}
            <div
              style={{
                position: "absolute",
                right: -165,
                bottom: 110 - floatY,
                backgroundColor: BUBBLY_COLORS.neutral900,
                border: `1.5px solid ${BUBBLY_COLORS.primary}`,
                borderRadius: 20,
                padding: "14px 20px",
                boxShadow: "0 22px 44px rgba(28, 25, 23, 0.24)",
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800, color: BUBBLY_COLORS.primary, letterSpacing: 1 }}>
                {screenMode === 0
                  ? "LIVE TRANSLATE"
                  : screenMode === 1
                    ? "ZERO-KNOWLEDGE"
                    : "ACOUSTIC ENGINE"}
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: BUBBLY_COLORS.white, marginTop: 3 }}>
                {screenMode === 0
                  ? isTranslated
                    ? "ES → EN · Cached ✓"
                    : "Tap to translate..."
                  : screenMode === 1
                    ? isVaultUnlocked
                      ? "Vault Unlocked 🔓"
                      : "PIN Verified ••••"
                    : "HD Audio Active 🔊"}
              </div>
            </div>
          </div>

          {/* Animated SaaS Cursor */}
          <AnimatedCursor
            frame={frame}
            waypoints={waypoints}
            clickFrames={[click1Frame, click2Frame, click3Frame]}
            opacity={cursorOpacity}
          />
        </AbsoluteFill>

        {/* Match-Cut 4: Radial Golden Shockwave clearing screen into Scene 5 */}
        {frame >= 510 && (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <div
              style={{
                position: "absolute",
                left: 705 - shockRadius,
                top: 791 - shockRadius,
                width: shockRadius * 2,
                height: shockRadius * 2,
                borderRadius: 9999,
                border: `18px solid ${BUBBLY_COLORS.primary}`,
                backgroundColor: `rgba(250, 204, 21, ${0.32 * (1 - shockT * 0.4)})`,
              }}
            />
            <AbsoluteFill
              style={{
                backgroundColor: BUBBLY_COLORS.neutral900,
                opacity: shockFillOpacity,
              }}
            />
          </AbsoluteFill>
        )}
      </CameraMotionBlur>
    </AbsoluteFill>
  );
};
