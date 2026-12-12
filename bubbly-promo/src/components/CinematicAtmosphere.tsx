import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";

/**
 * Strict 120 BPM Beat Grid at 60 FPS:
 * - 1 Major Beat = 30 frames (0.5s)
 * - 1 Half-Beat  = 15 frames (0.25s)
 */
export const BEAT = 30;
export const HALF_BEAT = 15;

/**
 * Agency-grade spring preset requested for crisp 60fps motion
 */
export const BUBBLY_SPRING = {
  mass: 0.7,
  damping: 14,
  stiffness: 200,
} as const;

type CinematicAtmosphereProps = {
  readonly dark?: boolean;
  readonly parallaxX?: number;
  readonly parallaxY?: number;
  readonly glowCenterX?: number;
  readonly glowCenterY?: number;
};

/**
 * Slow-drifting ambient honey/obsidian radial glow + parallax dot-grid
 * + lightweight 2.5% animated film grain (no expensive CSS blur filters).
 */
export const CinematicAtmosphere: React.FC<CinematicAtmosphereProps> = ({
  dark = false,
  parallaxX = 0,
  parallaxY = 0,
  glowCenterX = 50,
  glowCenterY = 50,
}) => {
  const frame = useCurrentFrame();

  const driftX = glowCenterX + Math.sin(frame * 0.018) * 6;
  const driftY = glowCenterY + Math.cos(frame * 0.015) * 5;
  const gridOffsetX = (parallaxX - frame * 0.18) % 44;
  const gridOffsetY = (parallaxY - frame * 0.12) % 44;

  // Step grain offset every 2 frames at 60fps for organic 30Hz cinema texture
  const grainStep = Math.floor(frame / 2);
  const grainX = (grainStep * 73) % 120;
  const grainY = (grainStep * 41) % 120;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id={dark ? "ambientGlowDark" : "ambientGlowLight"} cx={`${driftX}%`} cy={`${driftY}%`} r="58%">
            <stop
              offset="0%"
              stopColor={dark ? "#f59e0b" : "#fde68a"}
              stopOpacity={dark ? 0.18 : 0.62}
            />
            <stop
              offset="52%"
              stopColor={dark ? "#d97706" : "#fef3c7"}
              stopOpacity={dark ? 0.06 : 0.25}
            />
            <stop offset="100%" stopColor={dark ? "#1c1917" : "#fffdf7"} stopOpacity={0} />
          </radialGradient>

          <pattern
            id="parallaxDotGrid"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridOffsetX} ${gridOffsetY})`}
          >
            <circle
              cx="22"
              cy="22"
              r="1.35"
              fill={dark ? "rgba(255,255,255,0.08)" : "rgba(28,25,23,0.08)"}
            />
          </pattern>

          <pattern
            id="cinemaFilmGrain"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${grainX} ${grainY})`}
          >
            <rect x="8" y="14" width="2" height="2" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.5" />
            <rect x="34" y="6" width="1.5" height="1.5" fill={dark ? "#fde68a" : "#78716c"} opacity="0.6" />
            <rect x="62" y="28" width="2" height="1.5" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.4" />
            <rect x="94" y="18" width="1.5" height="2" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.5" />
            <rect x="19" y="54" width="1.5" height="1.5" fill={dark ? "#fde68a" : "#44403c"} opacity="0.45" />
            <rect x="48" y="72" width="2" height="2" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.35" />
            <rect x="82" y="60" width="1.5" height="1.5" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.55" />
            <rect x="108" y="84" width="2" height="1.5" fill={dark ? "#fde68a" : "#78716c"} opacity="0.45" />
            <rect x="26" y="98" width="2" height="1.5" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.5" />
            <rect x="68" y="106" width="1.5" height="2" fill={dark ? "#ffffff" : "#1c1917"} opacity="0.4" />
          </pattern>
        </defs>

        <rect width="1920" height="1080" fill={`url(#${dark ? "ambientGlowDark" : "ambientGlowLight"})`} />
        <rect width="1920" height="1080" fill="url(#parallaxDotGrid)" />
        <rect width="1920" height="1080" fill="url(#cinemaFilmGrain)" opacity={0.028} />
      </svg>
    </AbsoluteFill>
  );
};

type MaskedSlideWordProps = {
  readonly children: React.ReactNode;
  readonly delay: number;
  readonly style?: React.CSSProperties;
  readonly direction?: "up" | "down";
};

/**
 * Masked slide-up kinetic typography with crisp 60fps spring timing (no plain fades).
 */
export const MaskedSlideWord: React.FC<MaskedSlideWordProps> = ({
  children,
  delay,
  style,
  direction = "up",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prog = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: BUBBLY_SPRING,
  });

  const sign = direction === "up" ? 1 : -1;
  const offset = interpolate(prog, [0, 1], [115 * sign, 0]);
  const skew = interpolate(prog, [0, 1], [4 * sign, 0], {
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        display: "inline-block",
        overflow: "hidden",
        verticalAlign: "bottom",
        paddingBottom: 8,
        marginBottom: -8,
      }}
    >
      <div
        style={{
          fontFamily: BUBBLY_FONT,
          transform: `translateY(${offset}%) skewY(${skew}deg)`,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Staggered word-by-word masked kinetic headline.
 */
export const MaskedKineticLine: React.FC<{
  readonly words: readonly { text: string; color?: string; highlightBg?: string }[];
  readonly startFrame: number;
  readonly stagger?: number;
  readonly fontSize?: number;
  readonly letterSpacing?: number;
  readonly gap?: number;
}> = ({
  words,
  startFrame,
  stagger = 8,
  fontSize = 110,
  letterSpacing = -3.8,
  gap = 26,
}) => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap }}>
      {words.map((w, i) => (
        <MaskedSlideWord
          key={`${w.text}-${i}`}
          delay={startFrame + i * stagger}
          style={{
            fontSize,
            fontWeight: 800,
            letterSpacing,
            lineHeight: 1.04,
            color: w.color ?? BUBBLY_COLORS.neutral900,
            backgroundColor: w.highlightBg,
            padding: w.highlightBg ? "2px 24px 6px 24px" : undefined,
            borderRadius: w.highlightBg ? 24 : undefined,
          }}
        >
          {w.text}
        </MaskedSlideWord>
      ))}
    </div>
  );
};
