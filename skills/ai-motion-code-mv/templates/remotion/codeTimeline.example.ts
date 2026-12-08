import { SYNTAX } from "./theme";

export interface CodeToken {
  text: string;
  color: string;
  startSec: number; // exact vocal onset second when this word/token starts typing
  endSec: number; // exact second when this token completes typing
  glow?: boolean;
  italic?: boolean;
  squiggly?: boolean;
  selectBg?: boolean;
}

export interface CodeLineSpec {
  lineNumber: number;
  indent: number; // spaces
  tokens: CodeToken[];
  inlineLens?: {
    showAtSec: number;
    text: string;
    tone: "error" | "ok";
  };
}

export interface AutocompletePopupSpec {
  showStartSec: number;
  showEndSec: number;
  lineIndex: number;
  charOffset: number;
  items: { icon: string; label: string; detail: string; selected?: boolean }[];
}

export interface TerminalLogSpec {
  showAtSec: number;
  tag: "cmd" | "warn" | "err" | "ok";
  text: string;
}

export interface CameraKeyframe {
  sec: number;
  scale: number; // 1.0 = wide establishing, 2.0-2.35 = extreme @riandotnet macro close-up!
  rotX: number; // pitch deg
  rotY: number; // yaw deg (flips positive <-> negative across phrases!)
  rotZ: number; // roll deg
  focusCursor: number; // 0 = locked to overview center, 1 = locked dead-center onto live cursor!
  offsetX?: number; // extra pan nudge in px
  offsetY?: number;
}

// =========================================================================
// ACT 2: FULL-BLEED 3D MACRO JAVASCRIPT (6.30s - 15.35s) -> carousel.js
// Ground-truth Lyric.txt + forced_lyrics.json timings:
//   6.45s - 9.65s:  "I want one ticket off of your carousel"
//   10.50s - 15.22s: "But you should know that I die slow"
// =========================================================================
export const JS_LINES: CodeLineSpec[] = [
  {
    lineNumber: 1,
    indent: 0,
    tokens: [
      { text: "const ", color: SYNTAX.keyword, startSec: 6.32, endSec: 6.46 },
      { text: "ticket ", color: SYNTAX.ident, startSec: 6.46, endSec: 6.62 },
      { text: "= ", color: SYNTAX.punct, startSec: 6.62, endSec: 6.68 },
      { text: "i", color: SYNTAX.ident, startSec: 6.68, endSec: 6.74 },
      { text: ".", color: SYNTAX.punct, startSec: 6.74, endSec: 6.78 },
      { text: "want", color: SYNTAX.func, startSec: 6.78, endSec: 7.05, glow: true },
      { text: "(", color: SYNTAX.punct, startSec: 7.05, endSec: 7.12 },
      { text: '"one ticket"', color: SYNTAX.string, startSec: 7.12, endSec: 7.75, glow: true },
      { text: ")", color: SYNTAX.punct, startSec: 7.75, endSec: 7.85 },
    ],
  },
  {
    lineNumber: 2,
    indent: 2,
    tokens: [
      { text: ".", color: SYNTAX.punct, startSec: 7.88, endSec: 7.94 },
      { text: "off", color: SYNTAX.func, startSec: 7.94, endSec: 8.18, glow: true },
      { text: "(", color: SYNTAX.punct, startSec: 8.18, endSec: 8.24 },
      { text: "your", color: SYNTAX.ident, startSec: 8.24, endSec: 8.48 },
      { text: ".", color: SYNTAX.punct, startSec: 8.48, endSec: 8.54 },
      { text: "carousel", color: SYNTAX.error, startSec: 8.54, endSec: 9.42, glow: true, squiggly: true },
      { text: ");", color: SYNTAX.punct, startSec: 9.42, endSec: 9.56 },
    ],
    inlineLens: {
      showAtSec: 9.45,
      text: "! looping indefinitely",
      tone: "error",
    },
  },
  {
    lineNumber: 3,
    indent: 0,
    tokens: [
      { text: "if ", color: SYNTAX.keyword, startSec: 10.52, endSec: 10.95, glow: true },
      { text: "(", color: SYNTAX.punct, startSec: 10.95, endSec: 11.10 },
      { text: "you", color: SYNTAX.ident, startSec: 11.24, endSec: 11.68, glow: true },
      { text: ".", color: SYNTAX.punct, startSec: 11.68, endSec: 11.74 },
      { text: "should", color: SYNTAX.func, startSec: 11.74, endSec: 12.18, glow: true },
      { text: "Know", color: SYNTAX.func, startSec: 12.22, endSec: 12.78, glow: true },
      { text: "()) {", color: SYNTAX.punct, startSec: 12.78, endSec: 12.92 },
    ],
  },
  {
    lineNumber: 4,
    indent: 2,
    tokens: [
      { text: "return ", color: SYNTAX.keyword, startSec: 12.94, endSec: 13.38 },
      { text: "i", color: SYNTAX.error, startSec: 13.42, endSec: 13.78, glow: true },
      { text: ".", color: SYNTAX.punct, startSec: 13.78, endSec: 13.86 },
      { text: "die", color: SYNTAX.error, startSec: 13.94, endSec: 14.30, glow: true, squiggly: true },
      { text: "(", color: SYNTAX.punct, startSec: 14.30, endSec: 14.36 },
      { text: '"slow"', color: SYNTAX.string, startSec: 14.38, endSec: 15.02, glow: true, selectBg: true },
      { text: ");", color: SYNTAX.punct, startSec: 15.02, endSec: 15.16 },
    ],
    inlineLens: {
      showAtSec: 14.78,
      text: "! pulse fading",
      tone: "error",
    },
  },
  {
    lineNumber: 5,
    indent: 0,
    tokens: [{ text: "}", color: SYNTAX.punct, startSec: 15.16, endSec: 15.26 }],
  },
];

export const JS_AUTOCOMPLETE: AutocompletePopupSpec = {
  showStartSec: 14.15,
  showEndSec: 14.88,
  lineIndex: 3,
  charOffset: 14,
  items: [
    { icon: "s", label: '"slow"', detail: "memory.decay", selected: true },
    { icon: "s", label: '"quietly"', detail: "hallway.echo" },
    { icon: "s", label: '"alone"', detail: "state.void" },
  ],
};

export const JS_CAMERA: CameraKeyframe[] = [
  // Swoops in from dramatic oblique left-far angle -> dives right onto "one ticket"!
  { sec: 6.30, scale: 1.08, rotX: 14, rotY: 24, rotZ: -8.5, focusCursor: 0.35, offsetY: -30 },
  { sec: 7.15, scale: 1.98, rotX: 7, rotY: 14, rotZ: -4.2, focusCursor: 1.0 },
  { sec: 8.65, scale: 2.16, rotX: 5, rotY: 10, rotZ: -2.8, focusCursor: 1.0 },
  // Breath pull-back + dramatic opposite 3D angle flip between "carousel" and "But you should know"!
  { sec: 9.75, scale: 1.24, rotX: 11, rotY: -19, rotZ: 6.2, focusCursor: 0.30 },
  { sec: 10.65, scale: 1.72, rotX: 9, rotY: -17, rotZ: 5.0, focusCursor: 0.85 },
  // Extreme macro cursor lock across "you.shouldKnow()" -> "i.die('slow')"!
  { sec: 12.10, scale: 2.08, rotX: 6, rotY: -12, rotZ: 3.4, focusCursor: 1.0 },
  { sec: 14.20, scale: 2.26, rotX: 4.5, rotY: -7, rotZ: 1.8, focusCursor: 1.0 },
  // Whip push-in exit into optical Chorus MV burst
  { sec: 15.35, scale: 2.58, rotX: 2, rotY: -2, rotZ: 0.0, focusCursor: 1.0 },
];

// =========================================================================
// ACT 4: FULL-BLEED 3D MACRO PYTHON (23.55s - 32.15s) -> winter_call.py
// Ground-truth Lyric.txt + forced_lyrics.json timings:
//   23.60s - 25.60s: "What happened to you"
//   25.75s - 28.06s: "Why you're out on your own"
//   28.15s - 32.04s: "Merry Christmas, please don't call"
// =========================================================================
export const PY_LINES: CodeLineSpec[] = [
  {
    lineNumber: 1,
    indent: 0,
    tokens: [
      { text: "def ", color: SYNTAX.keyword, startSec: 23.58, endSec: 23.72, glow: true },
      { text: "what_", color: SYNTAX.func, startSec: 23.72, endSec: 24.18, glow: true },
      { text: "happened", color: SYNTAX.func, startSec: 24.22, endSec: 24.84, glow: true },
      { text: "(", color: SYNTAX.punct, startSec: 24.84, endSec: 24.90 },
      { text: "you", color: SYNTAX.error, startSec: 24.96, endSec: 25.44, glow: true },
      { text: ": ", color: SYNTAX.punct, startSec: 25.44, endSec: 25.48 },
      { text: "Memory", color: SYNTAX.mint, startSec: 25.48, endSec: 25.60 },
      { text: "):", color: SYNTAX.punct, startSec: 25.60, endSec: 25.68 },
    ],
  },
  {
    lineNumber: 2,
    indent: 4,
    tokens: [
      { text: "if ", color: SYNTAX.keyword, startSec: 25.76, endSec: 26.26 },
      { text: "you", color: SYNTAX.ident, startSec: 26.38, endSec: 26.68 },
      { text: ".", color: SYNTAX.punct, startSec: 26.68, endSec: 26.72 },
      { text: "out_", color: SYNTAX.string, startSec: 26.74, endSec: 26.94, glow: true },
      { text: "on_", color: SYNTAX.string, startSec: 26.94, endSec: 27.20, glow: true },
      { text: "your_", color: SYNTAX.string, startSec: 27.22, endSec: 27.44, glow: true },
      { text: "own", color: SYNTAX.string, startSec: 27.44, endSec: 27.96, glow: true },
      { text: "():", color: SYNTAX.punct, startSec: 27.96, endSec: 28.08 },
    ],
  },
  {
    lineNumber: 3,
    indent: 8,
    tokens: [
      { text: "wish", color: SYNTAX.func, startSec: 28.14, endSec: 28.42 },
      { text: "(", color: SYNTAX.punct, startSec: 28.42, endSec: 28.48 },
      { text: '"Merry ', color: SYNTAX.string, startSec: 28.50, endSec: 29.26, glow: true },
      { text: 'Christmas"', color: SYNTAX.string, startSec: 29.36, endSec: 30.38, glow: true },
      { text: ")", color: SYNTAX.punct, startSec: 30.38, endSec: 30.48 },
    ],
  },
  {
    lineNumber: 4,
    indent: 8,
    tokens: [
      { text: "return ", color: SYNTAX.keyword, startSec: 30.58, endSec: 30.92, glow: true },
      { text: "please_", color: SYNTAX.error, startSec: 30.94, endSec: 31.18, glow: true, squiggly: true },
      { text: "dont_", color: SYNTAX.error, startSec: 31.18, endSec: 31.64, glow: true, squiggly: true },
      { text: "call", color: SYNTAX.error, startSec: 31.66, endSec: 32.00, glow: true, squiggly: true, selectBg: true },
      { text: "()", color: SYNTAX.punct, startSec: 32.00, endSec: 32.10 },
    ],
    inlineLens: {
      showAtSec: 31.65,
      text: "✗ do not call",
      tone: "error",
    },
  },
];

export const PY_AUTOCOMPLETE: AutocompletePopupSpec = {
  showStartSec: 28.55,
  showEndSec: 29.65,
  lineIndex: 2,
  charOffset: 14,
  items: [
    { icon: "λ", label: '"Merry Christmas"', detail: "dec.25", selected: true },
    { icon: "λ", label: '"no_answer"', detail: "line.dead" },
    { icon: "λ", label: '"haunted_home"', detail: "echo.py" },
  ],
};

export const PY_CAMERA: CameraKeyframe[] = [
  // Starts from sweeping high-right oblique angle -> dives tightly onto what_happened(you)!
  { sec: 23.55, scale: 1.12, rotX: 15, rotY: -24, rotZ: 7.5, focusCursor: 0.30, offsetY: -20 },
  { sec: 24.45, scale: 2.12, rotX: 6.5, rotY: -12, rotZ: 3.8, focusCursor: 1.0 },
  // Sweeping orbital counter-swing across zero onto "out_on_your_own()"
  { sec: 26.20, scale: 1.85, rotX: 8, rotY: 14, rotZ: -4.8, focusCursor: 0.95 },
  { sec: 27.60, scale: 2.10, rotX: 6, rotY: 16, rotZ: -5.2, focusCursor: 1.0 },
  // Brief breath pull-out on "Merry" then intimate dive into "Merry Christmas" -> "please_dont_call()"
  { sec: 28.45, scale: 1.48, rotX: 10, rotY: 12, rotZ: -3.5, focusCursor: 0.72 },
  { sec: 29.60, scale: 2.18, rotX: 5.5, rotY: 8, rotZ: -2.2, focusCursor: 1.0 },
  { sec: 31.30, scale: 2.30, rotX: 4, rotY: -6, rotZ: 1.8, focusCursor: 1.0 },
  { sec: 32.15, scale: 2.52, rotX: 2, rotY: -9, rotZ: 2.5, focusCursor: 1.0 },
];

// =========================================================================
// ACT 6: FINAL FULL-BLEED 3D CODE (36.85s - 47.00s) -> disconnect.py
// Starts IMMEDIATELY after MV stops at 0:37 (36.85s) & stays in CODE until closing darken!
// Ground-truth Lyric.txt + forced_lyrics.json timings:
//   36.90s - 41.64s: "Merry Christmas, please don't call me"
//   42.95s - 46.06s: "Please don't call me"
//   47.44s - 49.90s: "Please don't call me" (fading gently under Blender 3D Antigravity outro!)
// =========================================================================
export const FINALE_LINES: CodeLineSpec[] = [
  {
    lineNumber: 1,
    indent: 0,
    tokens: [
      { text: "wish", color: SYNTAX.func, startSec: 36.92, endSec: 37.14 },
      { text: "(", color: SYNTAX.punct, startSec: 37.14, endSec: 37.20 },
      { text: '"Merry ', color: SYNTAX.string, startSec: 37.22, endSec: 37.76, glow: true },
      { text: 'Christmas"', color: SYNTAX.string, startSec: 37.80, endSec: 38.86, glow: true },
      { text: ")", color: SYNTAX.punct, startSec: 38.86, endSec: 38.96 },
    ],
  },
  {
    lineNumber: 2,
    indent: 0,
    tokens: [
      { text: "disconnect", color: SYNTAX.error, startSec: 39.22, endSec: 39.54, glow: true },
      { text: "(", color: SYNTAX.punct, startSec: 39.54, endSec: 39.60 },
      { text: '"please ', color: SYNTAX.string, startSec: 39.60, endSec: 39.78, glow: true },
      { text: "don't ", color: SYNTAX.error, startSec: 39.80, endSec: 40.48, glow: true, squiggly: true },
      { text: "call ", color: SYNTAX.error, startSec: 40.50, endSec: 40.98, glow: true, squiggly: true },
      { text: 'me"', color: SYNTAX.error, startSec: 41.00, endSec: 41.58, glow: true, selectBg: true },
      { text: ")", color: SYNTAX.punct, startSec: 41.58, endSec: 41.68 },
    ],
    inlineLens: {
      showAtSec: 41.35,
      text: "✓ line closed",
      tone: "ok",
    },
  },
  {
    lineNumber: 3,
    indent: 0,
    tokens: [
      { text: "# ", color: SYNTAX.comment, startSec: 42.85, endSec: 42.98, italic: true },
      { text: "please ", color: SYNTAX.comment, startSec: 43.00, endSec: 44.00, italic: true },
      { text: "don't ", color: SYNTAX.comment, startSec: 44.08, endSec: 44.60, italic: true },
      { text: "call ", color: SYNTAX.comment, startSec: 44.62, endSec: 45.18, italic: true },
      { text: "me...", color: SYNTAX.ident, startSec: 45.20, endSec: 46.02, italic: true, glow: true },
    ],
  },
];

export const FINALE_TERMINAL: TerminalLogSpec[] = [
  { showAtSec: 37.6, tag: "cmd", text: "$ python3 disconnect.py" },
  { showAtSec: 41.5, tag: "err", text: "CallRefusedError: Merry Christmas, please don't call me" },
  { showAtSec: 44.4, tag: "ok", text: "[Process exited · connection closed]" },
];

export const FINALE_CAMERA: CameraKeyframe[] = [
  // Dramatic oblique entry right at 0:37 -> dives tight onto "Merry Christmas" -> "please don't call me"!
  { sec: 36.85, scale: 1.24, rotX: 13, rotY: 22, rotZ: -7.2, focusCursor: 0.45 },
  { sec: 37.85, scale: 2.14, rotX: 6, rotY: 11, rotZ: -3.2, focusCursor: 1.0 },
  // Smooth camera swing to opposite side on "please don't call me"
  { sec: 39.55, scale: 2.02, rotX: 7, rotY: -13, rotZ: 4.0, focusCursor: 1.0 },
  { sec: 41.20, scale: 2.24, rotX: 4.5, rotY: -9, rotZ: 2.4, focusCursor: 1.0 },
  // Poetic studio pull-back revealing the full closing code & integrated terminal as music fades & screen darkens!
  { sec: 42.85, scale: 1.48, rotX: 7, rotY: -7, rotZ: 1.8, focusCursor: 0.55, offsetX: 40 },
  { sec: 44.80, scale: 0.96, rotX: 4, rotY: -3.5, rotZ: 0.8, focusCursor: 0.0, offsetX: 110, offsetY: 50 },
  { sec: 46.80, scale: 0.88, rotX: 1.5, rotY: -1, rotZ: 0.0, focusCursor: 0.0, offsetX: 110, offsetY: 70 },
];

/**
 * Dynamically generate organic tactile mechanical keystroke SFX frames directly
 * from the exact vocal-synced CodeToken timings (zero stiff robotic ticks!).
 */
const buildKeystrokeFrames = (
  allLines: CodeLineSpec[],
  fps = 30,
): { frame: number; kind: "thock" | "enter"; variant: number }[] => {
  const out: { frame: number; kind: "thock" | "enter"; variant: number }[] = [];
  let v = 0;
  for (const line of allLines) {
    for (const tok of line.tokens) {
      const len = tok.text.trim().length;
      if (len === 0) continue;
      // 1 tactile thock every ~3 characters inside the token's exact sung duration
      const hits = Math.max(1, Math.min(4, Math.round(len / 3.2)));
      for (let h = 0; h < hits; h++) {
        const frac = hits === 1 ? 0.25 : h / hits;
        const sec = tok.startSec + frac * (tok.endSec - tok.startSec);
        const frame = Math.round(sec * fps);
        // Prevent double-stacking within 3 frames
        if (out.length === 0 || frame - out[out.length - 1].frame >= 4) {
          out.push({ frame, kind: "thock", variant: (v % 5) + 1 });
          v += 1;
        }
      }
    }
    // Crisp Return/Enter thock at end of line
    const lastTok = line.tokens[line.tokens.length - 1];
    if (lastTok) {
      out.push({ frame: Math.round(lastTok.endSec * fps) + 1, kind: "enter", variant: 1 });
    }
  }
  return out;
};

export const KEYSTROKE_FRAMES = buildKeystrokeFrames([
  ...JS_LINES,
  ...PY_LINES,
  ...FINALE_LINES,
]);
