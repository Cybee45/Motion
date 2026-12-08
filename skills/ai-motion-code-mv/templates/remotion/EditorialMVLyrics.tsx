import type React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AE_CINEMA,
  AE_SNAPPY,
  editorialSerifFont,
  editorialSerifItalicFont,
  serifItalicFont,
  uiFont,
} from "./theme";

/**
 * Editorial Cinema Typography for MV Acts (1, 3, 5) inspired directly by @kage7609 & @imato:
 * - TWO true depth layers:
 *   - `layer="behind"`: Giant monument serif/editorial display physically BEHIND Jack Antonoff's head/body
 *     (sandwiched between HD MV background and BiRefNet transparent foreground singer cutout!)
 *   - `layer="front"`: Varied editorial placements — split LEFT/RIGHT flanking the singer's face,
 *     wide-tracked mid-frame cinema strips, stark upper-frame headlines, and whisper lowercase accents.
 * - ZERO YouTube-bottom caption monotony, ZERO Canva boxes, ZERO rainbow AI-slop 3D!
 */
export const EditorialMVLyrics: React.FC<{
  layer: "behind" | "front";
  globalOffsetSec?: number;
}> = ({ layer, globalOffsetSec = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = globalOffsetSec + frame / fps;

  // =========================================================================
  // BEHIND-THE-SINGER DEPTH LAYER (occluded naturally by Jack Antonoff cutout!)
  // =========================================================================
  if (layer === "behind") {
    // ACT 1B (4.55s - 6.32s): Giant high-contrast classic serif "HEAVY / GAZE" behind Jack in snow!
    if (t >= 4.55 && t <= 6.35) {
      const p1 = interpolate(t, [4.62, 5.05], [0, 1], {
        easing: AE_SNAPPY,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const p2 = interpolate(t, [5.12, 5.55], [0, 1], {
        easing: AE_SNAPPY,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const out = interpolate(t, [6.0, 6.32], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const scale = interpolate(t, [4.6, 6.32], [0.97, 1.05], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      return (
        <AbsoluteFill
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 310,
            pointerEvents: "none",
            zIndex: 8,
            transform: `scale(${scale})`,
          }}
        >
          <div
            style={{
              fontFamily: editorialSerifFont,
              fontSize: 205,
              fontWeight: 700,
              letterSpacing: "0.06em",
              lineHeight: 0.9,
              color: "rgba(245, 244, 239, 0.92)",
              textShadow: "0 12px 50px rgba(0, 0, 0, 0.55)",
              opacity: p1 * out,
              transform: `translateY(${interpolate(p1, [0, 1], [28, 0])}px)`,
            }}
          >
            HEAVY
          </div>
          <div
            style={{
              fontFamily: editorialSerifFont,
              fontSize: 235,
              fontWeight: 700,
              letterSpacing: "0.10em",
              lineHeight: 0.92,
              color: "rgba(245, 244, 239, 0.88)",
              textShadow: "0 14px 54px rgba(0, 0, 0, 0.55)",
              opacity: p2 * out,
              transform: `translateY(${interpolate(p2, [0, 1], [30, 0])}px)`,
            }}
          >
            GAZE
          </div>
        </AbsoluteFill>
      );
    }

    // ACT 3A (17.85s - 19.55s): Monumental stark "HAUNTED / HOME" behind Jack Antonoff!
    // Inspired directly by @kage7609 f10 & @imato f15 (stark editorial off-white + crisp 1-beat chromatic fringe)
    if (t >= 17.8 && t <= 19.6) {
      const p1 = interpolate(t, [17.88, 18.22], [0, 1], {
        easing: AE_SNAPPY,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const p2 = interpolate(t, [18.45, 18.80], [0, 1], {
        easing: AE_SNAPPY,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const out = interpolate(t, [19.22, 19.55], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      // Subtle brief chromatic optical split right on "HOME" snare impact (zero rainbow slop!)
      const split = interpolate(t, [18.52, 18.72, 19.05], [0, 7, 1.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      return (
        <AbsoluteFill
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 340,
            pointerEvents: "none",
            zIndex: 8,
          }}
        >
          <div
            style={{
              fontFamily: uiFont,
              fontSize: 162,
              fontWeight: 800,
              letterSpacing: "0.06em",
              lineHeight: 0.94,
              color: "rgba(244, 244, 240, 0.90)",
              opacity: p1 * out,
              transform: `scale(${interpolate(p1, [0, 1], [0.92, 1.0])})`,
            }}
          >
            HAUNTED
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: editorialSerifFont,
              fontSize: 255,
              fontWeight: 700,
              letterSpacing: "0.07em",
              lineHeight: 0.88,
              color: "#F8F8F4",
              opacity: p2 * out,
              transform: `scale(${interpolate(p2, [0, 1], [0.90, 1.03])})`,
              textShadow:
                split > 0.5
                  ? `${-split}px 0 0 rgba(220, 38, 38, 0.55), ${split}px 0 0 rgba(56, 189, 248, 0.45), 0 12px 48px rgba(0,0,0,0.6)`
                  : "0 12px 48px rgba(0, 0, 0, 0.6)",
            }}
          >
            HOME
          </div>
        </AbsoluteFill>
      );
    }

    // ACT 5A (32.15s - 34.90s): Classic tall editorial italic "Merry Christmas" behind Jack's shoulders!
    // Inspired directly by @kage7609 f19 & @imato f22
    if (t >= 32.15 && t <= 35.1) {
      const p1 = interpolate(t, [32.25, 32.85], [0, 1], {
        easing: AE_CINEMA,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const p2 = interpolate(t, [33.45, 34.05], [0, 1], {
        easing: AE_CINEMA,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const out = interpolate(t, [34.6, 35.05], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      return (
        <AbsoluteFill
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 310,
            pointerEvents: "none",
            zIndex: 8,
          }}
        >
          <div
            style={{
              fontFamily: editorialSerifItalicFont,
              fontSize: 185,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              lineHeight: 0.94,
              color: "rgba(246, 232, 186, 0.92)",
              textShadow: "0 8px 42px rgba(0, 0, 0, 0.65)",
              opacity: p1 * out,
              transform: `translateY(${interpolate(p1, [0, 1], [24, 0])}px)`,
            }}
          >
            Merry
          </div>
          <div
            style={{
              fontFamily: editorialSerifItalicFont,
              fontSize: 175,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              lineHeight: 0.94,
              color: "rgba(246, 232, 186, 0.88)",
              textShadow: "0 8px 42px rgba(0, 0, 0, 0.65)",
              opacity: p2 * out,
              transform: `translateY(${interpolate(p2, [0, 1], [24, 0])}px)`,
            }}
          >
            Christmas
          </div>
        </AbsoluteFill>
      );
    }

    return null;
  }

  // =========================================================================
  // FOREGROUND EDITORIAL TYPOGRAPHY (Flanked Left/Right, Wide Mid-Frame, Upper-Frame!)
  // =========================================================================

  // ACT 1A (2.15s - 4.65s): Split LEFT & RIGHT flanking Jack's close-up face!
  // "I want one ticket" (left) | "out of your" (right) -> then tiny whisper "heavy gaze" below!
  if (t >= 2.15 && t <= 6.28) {
    const out1 = interpolate(t, [4.35, 4.65], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const l1 = interpolate(t, [2.18, 2.55], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const l2 = interpolate(t, [2.65, 3.05], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const r1 = interpolate(t, [3.30, 3.72], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const r2 = interpolate(t, [3.90, 4.28], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    // Delicate small editorial whisper below when giant "HEAVY GAZE" sits behind Jack!
    const whisperIn = interpolate(t, [4.85, 5.25], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const whisperOut = interpolate(t, [5.95, 6.26], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 22 }}>
        {/* Left flanking stack beside Jack's face */}
        {t <= 4.7 && (
          <div
            style={{
              position: "absolute",
              top: 760,
              left: 68,
              display: "flex",
              flexDirection: "column",
              gap: 6,
              opacity: out1,
            }}
          >
            <div
              style={{
                fontFamily: uiFont,
                fontSize: 42,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "rgba(248, 248, 245, 0.94)",
                textShadow: "0 4px 24px rgba(0, 0, 0, 0.9)",
                opacity: l1,
                transform: `translateX(${interpolate(l1, [0, 1], [-18, 0])}px)`,
              }}
            >
              I want
            </div>
            <div
              style={{
                fontFamily: editorialSerifItalicFont,
                fontSize: 54,
                fontWeight: 400,
                color: "#FFFFFF",
                textShadow: "0 4px 26px rgba(0, 0, 0, 0.9)",
                opacity: l2,
                transform: `translateX(${interpolate(l2, [0, 1], [-18, 0])}px)`,
              }}
            >
              one ticket
            </div>
          </div>
        )}

        {/* Right flanking stack beside Jack's face */}
        {t <= 4.7 && (
          <div
            style={{
              position: "absolute",
              top: 840,
              right: 68,
              textAlign: "right",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              opacity: out1,
            }}
          >
            <div
              style={{
                fontFamily: uiFont,
                fontSize: 48,
                fontWeight: 600,
                color: "#FFFFFF",
                textShadow: "0 4px 28px rgba(0, 0, 0, 0.95)",
                opacity: r1,
                transform: `translateX(${interpolate(r1, [0, 1], [18, 0])}px)`,
              }}
            >
              out of
            </div>
            <div
              style={{
                fontFamily: editorialSerifItalicFont,
                fontSize: 52,
                color: "rgba(245, 244, 239, 0.9)",
                textShadow: "0 4px 24px rgba(0, 0, 0, 0.9)",
                opacity: r2,
                transform: `translateX(${interpolate(r2, [0, 1], [18, 0])}px)`,
              }}
            >
              your
            </div>
          </div>
        )}

        {/* Delicate minimal contrast whisper beneath giant behind-singer HEAVY GAZE */}
        {t >= 4.8 && (
          <div
            style={{
              position: "absolute",
              bottom: 245,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: serifItalicFont,
              fontSize: 46,
              letterSpacing: "0.26em",
              color: "rgba(245, 244, 239, 0.78)",
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.9)",
              opacity: whisperIn * whisperOut,
            }}
          >
            heavy gaze
          </div>
        )}
      </AbsoluteFill>
    );
  }

  // ACT 3A FRONT (15.40s - 19.55s): Ultra-wide-tracked mid-frame editorial strip (ref_new2 f14!)
  // "r u n n i n g   t h r o u g h   t h e   h a l l s" -> tiny whisper "haunted home" under giant behind-singer HOME!
  if (t >= 15.4 && t <= 19.55) {
    const pLine = interpolate(t, [15.45, 16.05], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const outLine = interpolate(t, [17.55, 17.9], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wIn = interpolate(t, [18.55, 18.88], [0, 1], { easing: AE_CINEMA, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wOut = interpolate(t, [19.22, 19.52], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 22 }}>
        {t <= 17.95 && (
          <div
            style={{
              position: "absolute",
              top: "49%",
              left: 48,
              right: 48,
              textAlign: "center",
              fontFamily: uiFont,
              fontSize: 32,
              fontWeight: 400,
              letterSpacing: `${interpolate(t, [15.45, 17.85], [0.22, 0.34], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}em`,
              textTransform: "lowercase",
              color: "rgba(248, 248, 245, 0.94)",
              textShadow: "0 2px 24px rgba(0, 0, 0, 0.95)",
              opacity: pLine * outLine,
              filter: `blur(${interpolate(pLine, [0, 1], [6, 0])}px)`,
            }}
          >
            running through the halls of your
          </div>
        )}

        {t >= 18.5 && (
          <div
            style={{
              position: "absolute",
              bottom: 240,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: uiFont,
              fontSize: 30,
              fontWeight: 500,
              letterSpacing: "0.42em",
              textTransform: "lowercase",
              color: "rgba(244, 244, 240, 0.84)",
              textShadow: "0 4px 22px rgba(0, 0, 0, 0.95)",
              opacity: wIn * wOut,
            }}
          >
            haunted home
          </div>
        )}
      </AbsoluteFill>
    );
  }

  // ACT 3B FRONT (19.55s - 23.58s): Split LEFT & RIGHT flanking Jack's face (exact @kage7609 f11-13 & @imato f17!)
  // Left of Jack: "and the / toughest / part" | Right of Jack: "is that / we both / KNOW"
  if (t >= 19.55 && t <= 23.6) {
    const out = interpolate(t, [23.28, 23.58], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wAnd = interpolate(t, [19.58, 19.95], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wTough = interpolate(t, [20.12, 20.52], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wPart = interpolate(t, [20.55, 20.95], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wIsThat = interpolate(t, [21.78, 22.15], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wWeBoth = interpolate(t, [22.26, 22.66], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const wKnow = interpolate(t, [22.98, 23.25], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 22, opacity: out }}>
        {/* Left column beside Jack's singing face */}
        <div
          style={{
            position: "absolute",
            top: 845,
            left: 56,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <span
            style={{
              fontFamily: uiFont,
              fontSize: 40,
              fontWeight: 500,
              color: "rgba(241, 245, 249, 0.88)",
              textShadow: "0 4px 24px rgba(0,0,0,0.95)",
              opacity: wAnd,
              transform: `translateY(${interpolate(wAnd, [0, 1], [14, 0])}px)`,
            }}
          >
            and the
          </span>
          <span
            style={{
              fontFamily: uiFont,
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
              textShadow: "0 4px 26px rgba(0,0,0,0.95)",
              opacity: wTough,
              transform: `translateY(${interpolate(wTough, [0, 1], [14, 0])}px)`,
            }}
          >
            toughest
          </span>
          <span
            style={{
              fontFamily: editorialSerifItalicFont,
              fontSize: 58,
              color: "rgba(248, 248, 245, 0.94)",
              textShadow: "0 4px 26px rgba(0,0,0,0.95)",
              opacity: wPart,
              transform: `translateY(${interpolate(wPart, [0, 1], [14, 0])}px)`,
            }}
          >
            part
          </span>
        </div>

        {/* Right column beside Jack's singing face */}
        <div
          style={{
            position: "absolute",
            top: 845,
            right: 56,
            textAlign: "right",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <span
            style={{
              fontFamily: uiFont,
              fontSize: 40,
              fontWeight: 500,
              color: "rgba(241, 245, 249, 0.88)",
              textShadow: "0 4px 24px rgba(0,0,0,0.95)",
              opacity: wIsThat,
              transform: `translateY(${interpolate(wIsThat, [0, 1], [14, 0])}px)`,
            }}
          >
            is that
          </span>
          <span
            style={{
              fontFamily: uiFont,
              fontSize: 48,
              fontWeight: 600,
              color: "rgba(248, 250, 252, 0.95)",
              textShadow: "0 4px 26px rgba(0,0,0,0.95)",
              opacity: wWeBoth,
              transform: `translateY(${interpolate(wWeBoth, [0, 1], [14, 0])}px)`,
            }}
          >
            we both
          </span>
          <span
            style={{
              fontFamily: editorialSerifFont,
              fontSize: 70,
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
              textShadow: "0 6px 32px rgba(0,0,0,0.95)",
              opacity: wKnow,
              transform: `scale(${interpolate(wKnow, [0, 1], [0.88, 1.02])})`,
            }}
          >
            know.
          </span>
        </div>
      </AbsoluteFill>
    );
  }

  // ACT 5B FRONT (34.65s - 36.85s -> stops cleanly at 0:37!):
  // Stark upper-frame headline "I'M NOT YOURS AT ALL" with restrained crimson "NOT" (inspired by @kage7609 f20!)
  if (t >= 34.65 && t <= 36.88) {
    const p1 = interpolate(t, [34.70, 35.15], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const p2 = interpolate(t, [35.30, 35.85], [0, 1], { easing: AE_SNAPPY, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const out = interpolate(t, [36.55, 36.85], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 22, opacity: out }}>
        {/* Stark editorial upper-frame lockup above Jack's close-up gaze */}
        <div
          style={{
            position: "absolute",
            top: 235,
            left: 52,
            right: 52,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              fontFamily: uiFont,
              fontSize: 74,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: "#F8F8F4",
              textShadow: "0 6px 34px rgba(0, 0, 0, 0.92)",
              opacity: p1,
              transform: `translateY(${interpolate(p1, [0, 1], [20, 0])}px)`,
            }}
          >
            I&apos;M{" "}
            <span style={{ color: "#DC2626", textShadow: "0 0 28px rgba(220,38,38,0.45), 0 6px 30px rgba(0,0,0,0.92)" }}>
              NOT
            </span>{" "}
            YOURS
          </div>
          <div
            style={{
              fontFamily: editorialSerifItalicFont,
              fontSize: 66,
              letterSpacing: "0.14em",
              color: "rgba(244, 244, 240, 0.90)",
              textShadow: "0 6px 28px rgba(0, 0, 0, 0.92)",
              opacity: p2,
              transform: `translateY(${interpolate(p2, [0, 1], [16, 0])}px)`,
            }}
          >
            at all.
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return null;
};
