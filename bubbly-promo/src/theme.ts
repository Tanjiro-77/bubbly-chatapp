import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily: jakartaFont } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const BUBBLY_FONT = jakartaFont;

/**
 * Bubbly V3 Honey Amber brand tokens mirrored from frontend/constants/theme.ts
 */
export const BUBBLY_COLORS = {
  // V3 Honey Amber Identity
  primary: "#f59e0b",
  primaryLight: "#fef3c7",
  primaryDark: "#d97706",
  accent: "#facc15",
  accentLight: "#fef9c3",
  warmCream: "#fffdf7",
  warmAmberTint: "#fffbeb",

  // Chat Bubbles
  otherBubble: "#FFFFFF",
  myBubble: "#FFF2C6",

  // Neutrals & Obsidian
  text: "#292524",
  textMuted: "#78716c",
  white: "#FFFFFF",
  black: "#000000",
  obsidian: "#0c0a09",
  neutral50: "#fafaf9",
  neutral100: "#f5f5f4",
  neutral200: "#e7e5e4",
  neutral300: "#d6d3d1",
  neutral400: "#a8a29e",
  neutral500: "#78716c",
  neutral600: "#57534e",
  neutral700: "#44403c",
  neutral800: "#292524",
  neutral900: "#1c1917",

  // Semantic Accents
  rose: "#ef4444",
  green: "#22c55e",
  emerald: "#10b981",
  sky: "#0284c7",
  skyLight: "#38bdf8",
  indigo: "#6366f1",
  purple: "#a855f7",
  orange: "#ea580c",

  // Borders
  cardBorder: "rgba(0, 0, 0, 0.06)",
  cardBorderMedium: "rgba(0, 0, 0, 0.09)",
  glassBorder: "rgba(255, 255, 255, 0.18)",
} as const;
