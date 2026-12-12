import React from "react";
import { interpolate } from "remotion";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";

type BubblyLogoMarkProps = {
  readonly size?: number;
  readonly dotScale?: number;
  readonly sheenProgress?: number; // 0..1 sweeps diagonal metallic sheen across the mark
};

/**
 * Crisp vector SVG mark inspired by Bubbly's sculptural Honey Amber "B" ribbon
 * wrapping an obsidian chat bubble with three warm cream dots + metallic sheen sweep.
 */
export const BubblyLogoMark: React.FC<BubblyLogoMarkProps> = ({
  size = 120,
  dotScale = 1,
  sheenProgress = -1,
}) => {
  const sheenX = sheenProgress >= 0
    ? interpolate(sheenProgress, [0, 1], [-140, 260])
    : -999;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bubblyGoldTop" x1="28" y1="20" x2="176" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="52%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="bubblyGoldBottom" x1="26" y1="184" x2="174" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="bubblyCreamRibbon" x1="36" y1="176" x2="152" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="60%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="bubblySpine" x1="26" y1="26" x2="54" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="bubblyObsidian" x1="46" y1="42" x2="150" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="100%" stopColor="#141210" />
        </linearGradient>
        <linearGradient id="metallicSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="45%" stopColor="#fffbeb" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="bubblyBClip">
          <path d="M30 46C30 30.536 42.536 18 58 18H118C152 18 172 37 172 63C172 80 162 93 147 99C165 106 176 121 176 141C176 168 154 184 118 184H42C34 184 30 179 30 171V46Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#bubblyBClip)">
        {/* Outer sculptural B base */}
        <path
          d="M30 46C30 30.536 42.536 18 58 18H118C152 18 172 37 172 63C172 80 162 93 147 99C165 106 176 121 176 141C176 168 154 184 118 184H42C34 184 30 179 30 171V46Z"
          fill="url(#bubblyGoldBottom)"
        />

        {/* Left vertical spine highlight */}
        <path
          d="M30 46C30 30.536 42.536 18 58 18H68C54 24 48 36 48 52V156C48 168 42 178 34 182C31.5 179.5 30 175.5 30 171V46Z"
          fill="url(#bubblySpine)"
        />

        {/* Obsidian chat interior */}
        <path
          d="M48 44C48 38 53 34 60 36C74 42 92 52 122 58C144 62 156 76 154 98C152 120 134 134 104 138C74 142 54 152 48 162V44Z"
          fill="url(#bubblyObsidian)"
        />

        {/* Upper folded golden ribbon */}
        <path
          d="M44 26C48 19 56 18 66 18H118C151 18 172 37 172 63C172 80 162 92 148 98C150 82 138 69 112 63C80 56 54 42 44 26Z"
          fill="url(#bubblyGoldTop)"
        />

        {/* Lower sweeping cream-amber ribbon */}
        <path
          d="M34 181C44 152 68 126 106 122C134 119 148 109 148 98C158 104 159 124 142 140C122 158 84 172 44 183C39 184 35 183 34 181Z"
          fill="url(#bubblyCreamRibbon)"
        />

        {/* Three signature chat dots */}
        <g transform={`translate(100, 96) scale(${dotScale}) translate(-100, -96)`}>
          <circle cx="75" cy="96" r="8.5" fill="#fef3c7" />
          <circle cx="100" cy="96" r="8.5" fill="#fef3c7" />
          <circle cx="125" cy="96" r="8.5" fill="#fef3c7" />
        </g>

        {/* Metallic diagonal light sheen sweep */}
        {sheenProgress >= 0 && sheenProgress <= 1 && (
          <g transform={`translate(${sheenX} -30) rotate(24)`}>
            <rect x="0" y="0" width="58" height="280" fill="url(#metallicSheen)" />
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * Top Brand Row badge mirrored from frontend/app/(auth)/welcome.tsx
 */
export const BubblyBrandBadge: React.FC<{
  readonly dark?: boolean;
  readonly showVersion?: boolean;
}> = ({ dark = false, showVersion = true }) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        fontFamily: BUBBLY_FONT,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            backgroundColor: BUBBLY_COLORS.primary,
          }}
        />
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 4.5,
            color: dark ? BUBBLY_COLORS.white : BUBBLY_COLORS.neutral900,
          }}
        >
          BUBBLY
        </span>
      </div>
      {showVersion && (
        <div
          style={{
            backgroundColor: BUBBLY_COLORS.primary,
            padding: "5px 13px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 0.8,
            color: BUBBLY_COLORS.neutral900,
          }}
        >
          V4.2.1
        </div>
      )}
    </div>
  );
};
