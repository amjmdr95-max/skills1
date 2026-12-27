import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadScheherazadeNew } from "@remotion/google-fonts/ScheherazadeNew";

const latinFont = loadPoppins("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});

const arabicFont = loadScheherazadeNew("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["arabic"],
});

export const FONTS = {
  // Keep Arabic as the explicit fallback for mixed Indonesian/Arabic text.
  sans: `"${latinFont.fontFamily}", "${arabicFont.fontFamily}", sans-serif`,
  arabic: `"${arabicFont.fontFamily}", serif`,
};

export const COLORS = {
  bgDeep: "#061318",
  bgMid: "#0B2027",
  bgCard: "rgba(12, 31, 38, 0.86)",
  bgCardSoft: "rgba(16, 42, 50, 0.68)",
  border: "rgba(229, 185, 92, 0.24)",
  borderSubtle: "rgba(167, 189, 184, 0.16)",
  text: "#F8F5EE",
  textMuted: "#A7BDB8",
  gold: "#E5B95C",
  goldBright: "#FBBF24",
  // Grammar color coding
  isim: "#34D399",
  isimBg: "rgba(52, 211, 153, 0.14)",
  isimBorder: "rgba(52, 211, 153, 0.48)",
  fiil: "#FBBF24",
  fiilBg: "rgba(251, 191, 36, 0.14)",
  fiilBorder: "rgba(251, 191, 36, 0.48)",
  harf: "#38BDF8",
  harfBg: "rgba(56, 189, 248, 0.14)",
  harfBorder: "rgba(56, 189, 248, 0.48)",
};

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  // Audio narration.wav is 105.330s -> 3160 frames at 30 fps
  durationInFrames: 3160,
  durationInSeconds: 105.33,
};

export const SCENES = {
  hook: { from: 0, duration: 480 },       // 0.0s - 16.0s
  types: { from: 480, duration: 1005 },   // 16.0s - 49.5s
  signs: { from: 1485, duration: 735 },   // 49.5s - 74.0s
  parse: { from: 2220, duration: 525 },   // 74.0s - 91.5s
  outro: { from: 2745, duration: 415 },   // 91.5s - 105.33s
} as const;
