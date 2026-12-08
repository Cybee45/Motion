import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {
  AutocompletePopupSpec,
  CameraKeyframe,
  CodeLineSpec,
  TerminalLogSpec,
} from "./codeTimeline";
import { AE_CINEMA, AE_SNAPPY, monoFont, SYNTAX, uiFont } from "./theme";

interface FullBleedCodeStageProps {
  activeFile: "carousel.js" | "winter_call.py" | "disconnect.py";
  langBadge: "JS" | "PY";
  langColor: string;
  lines: CodeLineSpec[];
  cameraKeyframes: CameraKeyframe[];
  autocomplete?: AutocompletePopupSpec;
  terminalLogs?: TerminalLogSpec[];
  segmentStartSec: number;
  segmentEndSec: number;
}

const FONT_SIZE = 44; // large physical OLED monitor typography for crisp extreme-macro filming!
const CHAR_WIDTH = 26.4; // exact JetBrains Mono 44px advance width
const LINE_STEP = 82;
const GUTTER_W = 86;

// Sample multi-keyframe 3D camera smoothly with cinematic S-curve easing
const sampleCamera = (t: number, kfs: CameraKeyframe[]) => {
  if (kfs.length === 0) {
    return { scale: 1.8, rotX: 6, rotY: -10, rotZ: 2, focusCursor: 1, offsetX: 0, offsetY: 0 };
  }
  if (t <= kfs[0].sec) {
    return { offsetX: 0, offsetY: 0, ...kfs[0] };
  }
  const last = kfs[kfs.length - 1];
  if (t >= last.sec) {
    return { offsetX: 0, offsetY: 0, ...last };
  }
  for (let i = 0; i < kfs.length - 1; i++) {
    const a = kfs[i];
    const b = kfs[i + 1];
    if (t >= a.sec && t <= b.sec) {
      const p = interpolate(t, [a.sec, b.sec], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return {
        scale: a.scale + (b.scale - a.scale) * p,
        rotX: a.rotX + (b.rotX - a.rotX) * p,
        rotY: a.rotY + (b.rotY - a.rotY) * p,
        rotZ: a.rotZ + (b.rotZ - a.rotZ) * p,
        focusCursor: a.focusCursor + (b.focusCursor - a.focusCursor) * p,
        offsetX: (a.offsetX ?? 0) + ((b.offsetX ?? 0) - (a.offsetX ?? 0)) * p,
        offsetY: (a.offsetY ?? 0) + ((b.offsetY ?? 0) - (a.offsetY ?? 0)) * p,
      };
    }
  }
  return { offsetX: 0, offsetY: 0, ...last };
};

/**
 * Renders one line with TRUE per-word/per-token vocal-cadence typing bursts
 * (zero robotic linear char-per-second!), red squigglies, selection highlight,
 * glowing vertical OLED beam cursor, and @riandotnet inverted glass reflection.
 */
const CadenceCodeLine: React.FC<{
  line: CodeLineSpec;
  t: number;
  isActive: boolean;
  reflection?: boolean;
}> = ({ line, t, isActive, reflection = false }) => {
  const cursorBlink = Math.sin(t * 13.5) > -0.35 ? 1 : 0.3;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: LINE_STEP,
        fontFamily: monoFont,
        fontSize: FONT_SIZE,
        fontWeight: 500,
        letterSpacing: "-0.015em",
        whiteSpace: "pre",
        position: "relative",
        transform: reflection ? "scaleY(-1)" : undefined,
        opacity: reflection ? 0.24 : 1,
        filter: reflection ? "blur(1.9px)" : undefined,
        marginTop: reflection ? -22 : 0,
        marginBottom: reflection ? -38 : 0,
        WebkitMaskImage: reflection
          ? "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.0) 82%)"
          : undefined,
        maskImage: reflection
          ? "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.0) 82%)"
          : undefined,
        pointerEvents: "none",
      }}
    >
      {/* Subtle line-number gutter */}
      <span
        style={{
          width: GUTTER_W - 28,
          textAlign: "right",
          marginRight: 28,
          fontSize: 24,
          color: reflection ? "transparent" : SYNTAX.lineNum,
          flexShrink: 0,
        }}
      >
        {String(line.lineNumber).padStart(2, "0")}
      </span>

      {/* Indentation */}
      <span>{" ".repeat(line.indent)}</span>

      {/* Token-by-token musical cadence slices */}
      {line.tokens.map((tok, idx) => {
        if (t < tok.startSec) return null;
        // Snappy Ease-Out typing burst synchronized directly to sung word onset!
        const p = interpolate(t, [tok.startSec, tok.endSec], [0, 1], {
          easing: Easing.out(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const visCount = Math.max(1, Math.round(p * tok.text.length));
        const slice = tok.text.slice(0, visCount);
        return (
          <span
            key={idx}
            style={{
              color: tok.color,
              fontStyle: tok.italic ? "italic" : "normal",
              textDecoration:
                tok.squiggly && !reflection ? "underline wavy #FB7185" : "none",
              textUnderlineOffset: 8,
              backgroundColor:
                tok.selectBg && !reflection
                  ? "rgba(56, 189, 248, 0.22)"
                  : "transparent",
              borderRadius: tok.selectBg ? 6 : 0,
              padding: tok.selectBg ? "0 5px" : 0,
              textShadow: tok.glow
                ? `0 0 22px ${tok.color}B8, 0 0 46px ${tok.color}4A`
                : `0 0 12px ${tok.color}36`,
            }}
          >
            {slice}
          </span>
        );
      })}

      {/* Luminous vertical OLED cursor beam */}
      {isActive && !reflection && (
        <span
          style={{
            display: "inline-block",
            width: 4.5,
            height: 52,
            marginLeft: 2,
            borderRadius: 2,
            backgroundColor: "#F0F9FF",
            boxShadow:
              "0 0 14px #38BDF8, 0 0 34px rgba(56, 189, 248, 0.9), 0 0 58px rgba(192, 132, 252, 0.5)",
            opacity: cursorBlink,
          }}
        />
      )}

      {/* Minimal VS Code Error Lens pill */}
      {line.inlineLens && !reflection && t >= line.inlineLens.showAtSec && (
        <span
          style={{
            marginLeft: 26,
            padding: "6px 14px",
            borderRadius: 6,
            fontSize: 22,
            fontFamily: monoFont,
            fontWeight: 500,
            backgroundColor:
              line.inlineLens.tone === "error"
                ? "rgba(251, 113, 133, 0.14)"
                : "rgba(52, 211, 153, 0.14)",
            color: line.inlineLens.tone === "error" ? "#FDA4AF" : "#6EE7B7",
            boxShadow:
              line.inlineLens.tone === "error"
                ? "0 0 26px rgba(251, 113, 133, 0.22)"
                : "0 0 26px rgba(52, 211, 153, 0.22)",
            opacity: interpolate(
              t,
              [line.inlineLens.showAtSec, line.inlineLens.showAtSec + 0.2],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            ),
          }}
        >
          {line.inlineLens.text}
        </span>
      )}
    </div>
  );
};

/**
 * FULL-BLEED INFINITE 3D MACRO OLED MONITOR (@riandotnet faithful architecture):
 * - ZERO floating rounded card, ZERO macOS traffic lights, ZERO boxed Canva UI!
 * - Infinite dark OLED editor plane extending far past all viewport edges
 * - Dynamic multi-angle 3D camera choreography (oblique swoop-in, extreme macro cursor lock,
 *   rhythmic whip pull-back & opposite angle flips, poetic terminal pull-out)
 * - Word-by-word musical cadence typing synced to exact sung Lyric.txt timestamps
 * - Inverted OLED glass reflection beneath active typing line + shallow macro lens DOF blur
 */
export const FullBleedCodeStage: React.FC<FullBleedCodeStageProps> = ({
  activeFile,
  langBadge,
  langColor,
  lines,
  cameraKeyframes,
  autocomplete,
  terminalLogs = [],
  segmentStartSec,
  segmentEndSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < segmentStartSec - 0.14 || t > segmentEndSec + 0.14) return null;

  // Seamless optical entry & exit (rack-focus blur + opacity, zero PPT slide!)
  const enterP = interpolate(t, [segmentStartSec - 0.1, segmentStartSec + 0.26], [0, 1], {
    easing: AE_CINEMA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitP = interpolate(t, [segmentEndSec - 0.24, segmentEndSec + 0.12], [1, 0], {
    easing: AE_CINEMA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = enterP * exitP;

  // Compute exact active line & live continuous cursor X position (in editor coordinates!)
  let activeLineIdx = 0;
  let activeCharCols = 0;
  lines.forEach((line, idx) => {
    const lineFirst = line.tokens[0]?.startSec ?? 999;
    if (t >= lineFirst) {
      activeLineIdx = idx;
      let cols = line.indent;
      for (const tok of line.tokens) {
        if (t < tok.startSec) break;
        const p = interpolate(t, [tok.startSec, tok.endSec], [0, 1], {
          easing: Easing.out(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        cols += p * tok.text.length;
      }
      activeCharCols = cols;
    }
  });

  // Editor origin coordinates inside the 2200x2000 infinite OLED plane
  // Code block starts at x=540, y=680 inside the plane (centered around 1100, 1000)
  const CODE_ORIGIN_X = 540;
  const CODE_ORIGIN_Y = 680;
  const PLANE_W = 2200;
  const PLANE_H = 2000;

  // Exact live cursor pixel coordinates relative to plane center (PLANE_W/2, PLANE_H/2)
  const cursorPlaneX = CODE_ORIGIN_X + GUTTER_W + activeCharCols * CHAR_WIDTH - PLANE_W / 2;
  const cursorPlaneY = CODE_ORIGIN_Y + activeLineIdx * LINE_STEP + LINE_STEP * 0.5 - PLANE_H / 2;

  // Overview anchor point (shows full code block + subtle top tabs / bottom terminal cleanly when pulled back)
  const overviewX = CODE_ORIGIN_X + 360 - PLANE_W / 2;
  const overviewY = CODE_ORIGIN_Y + (lines.length * LINE_STEP) * 0.52 - PLANE_H / 2;

  // Sample dynamic multi-angle 3D camera choreography
  const cam = sampleCamera(t, cameraKeyframes);

  // Subtle organic handheld macro lens micro-breathing
  const breatheX = Math.sin(t * 1.15) * 6;
  const breatheY = Math.cos(t * 0.88) * 5;
  const breatheRot = Math.sin(t * 0.72) * 0.6;

  // Target focal point blends smoothly between overview center & live glowing cursor!
  // Slight left lead (-38px) keeps the just-typed word prominently framed left-of-cursor!
  const focusX =
    overviewX * (1 - cam.focusCursor) + (cursorPlaneX - 42) * cam.focusCursor + (cam.offsetX ?? 0);
  const focusY =
    overviewY * (1 - cam.focusCursor) + cursorPlaneY * cam.focusCursor + (cam.offsetY ?? 0);

  const entryBlur = interpolate(enterP, [0, 1], [11, 0]);

  // Autocomplete dropdown visibility
  const showPopup =
    autocomplete && t >= autocomplete.showStartSec && t <= autocomplete.showEndSec;
  const popupEnter = showPopup
    ? spring({
        frame: Math.max(0, Math.round((t - autocomplete.showStartSec) * fps)),
        fps,
        config: { damping: 20, stiffness: 280, mass: 0.65 },
      })
    : 0;

  // Subtle deterministic OLED micro dust motes
  const dustParticles = Array.from({ length: 10 }).map((_, i) => {
    const baseX = random(`v2-dx-${i}`) * 1080;
    const baseY = random(`v2-dy-${i}`) * 1920;
    const size = 2.0 + random(`v2-ds-${i}`) * 3.5;
    const speedY = 12 + random(`v2-dv-${i}`) * 20;
    const y = (baseY - t * speedY + 1920 * 10) % 1920;
    const x = baseX + Math.sin(t * 0.8 + i * 2.4) * 22;
    const alpha = 0.12 + 0.14 * Math.sin(t * 2.0 + i);
    return { x, y, size, alpha };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SYNTAX.bg,
        opacity: masterOpacity,
        overflow: "hidden",
        zIndex: 30,
      }}
    >
      {/* Ultra-subtle monitor phosphor backlight ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: -140,
          background:
            langBadge === "JS"
              ? "radial-gradient(ellipse 68% 48% at 50% 48%, rgba(56, 189, 248, 0.11) 0%, rgba(192, 132, 252, 0.06) 44%, transparent 74%)"
              : "radial-gradient(ellipse 68% 48% at 50% 48%, rgba(251, 191, 36, 0.09) 0%, rgba(251, 113, 133, 0.08) 44%, transparent 74%)",
          pointerEvents: "none",
        }}
      />

      {/* 3D Macro Camera Stage (Full-Bleed Infinite OLED Editor Plane — ZERO CARD!) */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1050,
          filter: entryBlur > 0.2 ? `blur(${entryBlur}px)` : "none",
        }}
      >
        <div
          style={{
            width: PLANE_W,
            height: PLANE_H,
            flexShrink: 0,
            position: "relative",
            backgroundColor: "#06080E",
            backgroundImage:
              "radial-gradient(ellipse 55% 45% at 46% 44%, rgba(18, 24, 38, 0.55) 0%, rgba(5, 7, 11, 0.96) 72%)",
            // 3D camera transform: rotate plane in 3D, scale to macro zoom, then translate live cursor straight to screen center!
            transform: `scale(${cam.scale}) rotateX(${cam.rotX}deg) rotateY(${cam.rotY}deg) rotateZ(${cam.rotZ + breatheRot}deg) translate3d(${-focusX + breatheX}px, ${-focusY + breatheY}px, 0px)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Minimal full-width VS Code top bar (part of the infinite desktop monitor — NEVER a rounded card!) */}
          <div
            style={{
              position: "absolute",
              top: CODE_ORIGIN_Y - 148,
              left: 0,
              right: 0,
              paddingLeft: CODE_ORIGIN_X + 20,
              paddingBottom: 18,
              borderBottom: "1px solid rgba(255, 255, 255, 0.055)",
              display: "flex",
              alignItems: "center",
              gap: 34,
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 20,
                color: activeFile === "carousel.js" ? "#E2E8F0" : "rgba(148,163,184,0.34)",
                borderBottom:
                  activeFile === "carousel.js" ? "2px solid #FBBF24" : "2px solid transparent",
                paddingBottom: 10,
              }}
            >
              <span style={{ color: "#FBBF24", marginRight: 8, fontWeight: 700 }}>JS</span>
              carousel.js
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 20,
                color: activeFile === "winter_call.py" ? "#E2E8F0" : "rgba(148,163,184,0.34)",
                borderBottom:
                  activeFile === "winter_call.py" ? "2px solid #38BDF8" : "2px solid transparent",
                paddingBottom: 10,
              }}
            >
              <span style={{ color: "#38BDF8", marginRight: 8, fontWeight: 700 }}>PY</span>
              winter_call.py
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 20,
                color: activeFile === "disconnect.py" ? "#E2E8F0" : "rgba(148,163,184,0.34)",
                borderBottom:
                  activeFile === "disconnect.py" ? "2px solid #FB7185" : "2px solid transparent",
                paddingBottom: 10,
              }}
            >
              <span style={{ color: "#FB7185", marginRight: 8, fontWeight: 700 }}>PY</span>
              disconnect.py
            </span>
          </div>

          {/* Subtle breadcrumb trail */}
          <div
            style={{
              position: "absolute",
              top: CODE_ORIGIN_Y - 72,
              left: CODE_ORIGIN_X + 24,
              fontFamily: uiFont,
              fontSize: 19,
              color: "rgba(148, 163, 184, 0.34)",
              letterSpacing: "0.02em",
            }}
          >
            src &nbsp;›&nbsp; bleachers &nbsp;›&nbsp; {activeFile}
          </div>

          {/* Subtle vertical indent guides like real VS Code */}
          <div
            style={{
              position: "absolute",
              top: CODE_ORIGIN_Y - 12,
              left: CODE_ORIGIN_X + GUTTER_W - 14,
              width: 1,
              height: lines.length * LINE_STEP + 60,
              backgroundColor: "rgba(255, 255, 255, 0.04)",
            }}
          />

          {/* Main Code Lines positioned on the infinite OLED plane */}
          <div
            style={{
              position: "absolute",
              top: CODE_ORIGIN_Y,
              left: CODE_ORIGIN_X,
              right: 0,
            }}
          >
            {lines.map((line, idx) => {
              const firstStart = line.tokens[0]?.startSec ?? 999;
              const isActive = idx === activeLineIdx;
              if (t < firstStart && !isActive) return null;
              return (
                <div
                  key={line.lineNumber}
                  style={{
                    position: "relative",
                    backgroundColor: isActive
                      ? "rgba(255, 255, 255, 0.026)"
                      : "transparent",
                    borderLeft: isActive
                      ? `2px solid ${langColor}99`
                      : "2px solid transparent",
                  }}
                >
                  <CadenceCodeLine line={line} t={t} isActive={isActive} />
                  {/* Signature @riandotnet inverted glass reflection directly under active typing line! */}
                  {isActive && (
                    <CadenceCodeLine line={line} t={t} isActive={false} reflection />
                  )}
                </div>
              );
            })}

            {/* Tight unobtrusive VS Code Intellisense popup right under active cursor */}
            {showPopup && autocomplete && (
              <div
                style={{
                  position: "absolute",
                  top: autocomplete.lineIndex * LINE_STEP + 76,
                  left: GUTTER_W + autocomplete.charOffset * CHAR_WIDTH - 40,
                  width: 390,
                  borderRadius: 8,
                  backgroundColor: "rgba(11, 14, 22, 0.94)",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  boxShadow: "0 18px 48px rgba(0, 0, 0, 0.78)",
                  padding: 6,
                  transform: `translateY(${interpolate(popupEnter, [0, 1], [10, 0])}px) scale(${interpolate(popupEnter, [0, 1], [0.95, 1])})`,
                  opacity: popupEnter,
                  zIndex: 15,
                }}
              >
                {autocomplete.items.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "7px 12px",
                      borderRadius: 5,
                      backgroundColor: item.selected
                        ? "rgba(56, 189, 248, 0.22)"
                        : "transparent",
                      fontFamily: monoFont,
                      fontSize: 21,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 4,
                          backgroundColor: item.selected
                            ? "rgba(56, 189, 248, 0.34)"
                            : "rgba(148, 163, 184, 0.14)",
                          color: item.selected ? "#BAE6FD" : "#94A3B8",
                          fontSize: 14,
                          fontWeight: 700,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {item.icon}
                      </span>
                      <span style={{ color: item.selected ? "#FFFFFF" : "#CBD5E1" }}>
                        {item.label}
                      </span>
                    </div>
                    <span style={{ fontSize: 16, color: "rgba(148, 163, 184, 0.52)" }}>
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Seamless full-width Integrated Terminal (ONLY seen during wide pull-back finale!) */}
          {terminalLogs.length > 0 && (
            <div
              style={{
                position: "absolute",
                top: CODE_ORIGIN_Y + lines.length * LINE_STEP + 92,
                left: 0,
                right: 0,
                paddingLeft: CODE_ORIGIN_X + 26,
                paddingTop: 22,
                borderTop: "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 28,
                  fontFamily: uiFont,
                  fontSize: 16,
                  letterSpacing: "0.14em",
                  color: "rgba(148, 163, 184, 0.36)",
                  marginBottom: 14,
                }}
              >
                <span>PROBLEMS</span>
                <span style={{ color: "#E2E8F0", borderBottom: "1px solid #38BDF8", paddingBottom: 4 }}>
                  TERMINAL
                </span>
                <span>OUTPUT</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {terminalLogs.map((log, i) => {
                  if (t < log.showAtSec) return null;
                  const fade = interpolate(
                    t,
                    [log.showAtSec, log.showAtSec + 0.24],
                    [0, 1],
                    { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  );
                  const c =
                    log.tag === "err"
                      ? "#FB7185"
                      : log.tag === "warn"
                        ? "#FBBF24"
                        : log.tag === "ok"
                          ? "#34D399"
                          : "#94A3B8";
                  return (
                    <div
                      key={i}
                      style={{
                        fontFamily: monoFont,
                        fontSize: 23,
                        color: c,
                        opacity: fade,
                        textShadow: log.tag === "err" ? "0 0 16px rgba(251,113,133,0.45)" : "none",
                      }}
                    >
                      {log.text}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>

      {/* Subtle OLED subpixel micro-matrix texture */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
          opacity: 0.36,
          pointerEvents: "none",
        }}
      />

      {/* Micro floating studio bokeh motes */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {dustParticles.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: d.size,
              height: d.size,
              borderRadius: "50%",
              backgroundColor: i % 2 === 0 ? "#BAE6FD" : "#FDE68A",
              opacity: d.alpha,
              filter: "blur(1.2px)",
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Real macro-lens shallow Depth-of-Field edge blur (top & bottom softly defocus, center stays razor-sharp!) */}
      <AbsoluteFill
        style={{
          backdropFilter: "blur(3.6px)",
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 30% at 50% 50%, transparent 42%, black 100%)",
          maskImage:
            "radial-gradient(ellipse 76% 30% at 50% 50%, transparent 42%, black 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Deep natural optical vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 84% 68% at 50% 50%, transparent 38%, rgba(0, 0, 0, 0.78) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
