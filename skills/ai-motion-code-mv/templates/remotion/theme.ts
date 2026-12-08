import { loadFont as loadInstrumentSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadSyne } from "@remotion/google-fonts/Syne";
import { Easing } from "remotion";

export const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: serifItalicFont } = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

export const { fontFamily: editorialSerifFont } = loadPlayfair("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: editorialSerifItalicFont } = loadPlayfair("italic", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

export const { fontFamily: displayFont } = loadSyne("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: uiFont } = loadInter("normal", {
  weights: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const MV_WIDTH = 1080;
export const MV_HEIGHT = 1920;
export const MV_FPS = 30;
export const MV_DURATION = 50 * MV_FPS; // 1500 frames (2:11 - 3:01)

// Cinematic After Effects speed-graph curves
export const AE_CINEMA = Easing.bezier(0.16, 1, 0.3, 1);
export const AE_SNAPPY = Easing.bezier(0.22, 1, 0.36, 1);
export const AE_SMOOTH = Easing.bezier(0.45, 0, 0.25, 1);

// Authentic @riandotnet Tokyo-Night / OLED Dark Syntax Palette (infinite dark glass canvas)
export const SYNTAX = {
  bg: "#04060A",
  keyword: "#C084FC", // violet/magenta (const, if, def, return)
  func: "#38BDF8", // luminous cyan (want, shouldKnow, what_happened)
  string: "#FBBF24", // warm amber-gold ("one ticket", "slow", "Merry Christmas")
  error: "#FB7185", // rose-crimson (carousel, die, please_dont_call, disconnect)
  mint: "#34D399", // emerald mint (Memory, ok badges)
  ident: "#E2E8F0", // crisp ice white
  punct: "#64748B", // muted slate punctuation
  comment: "#718096", // cool silver comment whisper
  lineNum: "rgba(148, 163, 184, 0.24)",
} as const;
