import React from "react";
import { Easing, interpolate } from "remotion";
import { BUBBLY_COLORS } from "../theme";

export type CursorWaypoint = {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
};

type AnimatedCursorProps = {
  readonly frame: number;
  readonly waypoints: readonly CursorWaypoint[];
  readonly clickFrames: readonly number[];
  readonly opacity?: number;
};

/**
 * Crisp 60fps SaaS pointer with honey-amber click ripple and tactile press bounce.
 */
export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  frame,
  waypoints,
  clickFrames,
  opacity = 1,
}) => {
  const frames = waypoints.map((w) => w.frame);
  const xs = waypoints.map((w) => w.x);
  const ys = waypoints.map((w) => w.y);

  const x = interpolate(frame, frames, xs, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const y = interpolate(frame, frames, ys, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  let pressScale = 1;
  for (const cf of clickFrames) {
    if (frame >= cf - 4 && frame <= cf + 18) {
      pressScale = interpolate(
        frame,
        [cf - 4, cf + 4, cf + 18],
        [1, 0.78, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
      break;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate3d(${x}px, ${y}px, 0)`,
        opacity,
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      {/* Expanding amber click ripples tuned for 60fps */}
      {clickFrames.map((cf) => {
        if (frame < cf || frame > cf + 36) return null;
        const rippleScale = interpolate(frame, [cf, cf + 36], [0.25, 2.5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const rippleOpacity = interpolate(frame, [cf, cf + 36], [0.9, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={cf}
            style={{
              position: "absolute",
              left: -26,
              top: -26,
              width: 52,
              height: 52,
              borderRadius: 999,
              border: `3px solid ${BUBBLY_COLORS.primary}`,
              backgroundColor: "rgba(245, 158, 11, 0.18)",
              transform: `scale(${rippleScale})`,
              opacity: rippleOpacity,
            }}
          />
        );
      })}

      {/* Crisp SVG pointer */}
      <div
        style={{
          transform: `scale(${pressScale})`,
          transformOrigin: "4px 4px",
        }}
      >
        <svg width="42" height="46" viewBox="0 0 36 40" fill="none">
          <path
            d="M4 3L30 20.5L17.5 23.2L11.5 35L4 3Z"
            fill={BUBBLY_COLORS.white}
            stroke={BUBBLY_COLORS.neutral900}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="7.5" cy="7.5" r="2" fill={BUBBLY_COLORS.primary} />
        </svg>
      </div>
    </div>
  );
};
