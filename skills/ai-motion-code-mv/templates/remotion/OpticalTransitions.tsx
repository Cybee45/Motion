import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Organic Analog Film Burn / Warm Amber-Crimson Light Leak Bridge
 * Replaces harsh PPT slide cuts with fluid optical exposure melt (inspired by @husn1xd f108).
 */
export const FilmBurnOverlay: React.FC<{
  centerSec: number;
  durationSec?: number;
  palette?: "amber" | "crimson" | "cyan";
}> = ({ centerSec, durationSec = 0.65, palette = "amber" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const half = durationSec / 2;
  if (t < centerSec - half || t > centerSec + half) return null;

  const local = (t - (centerSec - half)) / durationSec; // 0 -> 1
  const peak = Math.sin(local * Math.PI); // smooth 0 -> 1 -> 0 bell
  const driftX = interpolate(local, [0, 1], [-180, 220]);
  const driftY = interpolate(local, [0, 1], [140, -160]);
  const scale = interpolate(peak, [0, 1], [0.82, 1.38]);

  const colors =
    palette === "cyan"
      ? {
          core: "rgba(186, 230, 253, 0.92)",
          mid: "rgba(56, 189, 248, 0.68)",
          edge: "rgba(99, 102, 241, 0.25)",
        }
      : palette === "crimson"
        ? {
            core: "rgba(254, 240, 138, 0.90)",
            mid: "rgba(249, 115, 22, 0.72)",
            edge: "rgba(220, 38, 38, 0.42)",
          }
        : {
            core: "rgba(254, 249, 195, 0.92)",
            mid: "rgba(251, 146, 60, 0.74)",
            edge: "rgba(234, 88, 12, 0.34)",
          };

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 60, overflow: "hidden" }}>
      {/* Warm overexposure core flare */}
      <div
        style={{
          position: "absolute",
          inset: -240,
          background: `radial-gradient(ellipse 68% 58% at 52% 48%, ${colors.core} 0%, ${colors.mid} 38%, ${colors.edge} 72%, transparent 100%)`,
          transform: `translate(${driftX}px, ${driftY}px) scale(${scale})`,
          opacity: peak * 0.94,
          mixBlendMode: "screen",
        }}
      />
      {/* Secondary diagonal streak */}
      <div
        style={{
          position: "absolute",
          top: -200,
          bottom: -200,
          left: `${interpolate(local, [0, 1], [-40, 95])}%`,
          width: 440,
          background: `linear-gradient(90deg, transparent 0%, ${colors.mid} 45%, ${colors.core} 55%, transparent 100%)`,
          transform: "rotate(16deg)",
          opacity: peak * 0.75,
          mixBlendMode: "screen",
          filter: "blur(26px)",
        }}
      />
      {/* Soft analog bokeh halo orb (replaces hard line so film burn stays 100% organic!) */}
      <div
        style={{
          position: "absolute",
          top: `${interpolate(local, [0, 1], [62, 22])}%`,
          left: `${interpolate(local, [0, 1], [18, 66])}%`,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.core} 0%, ${colors.mid} 45%, transparent 72%)`,
          opacity: peak * 0.68,
          mixBlendMode: "screen",
          filter: "blur(46px)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Brief RGB Chromatic Aberration + CRT Scanlines Impact Pulse (4-8 frames at transitions)
 */
export const CRTGlitchPulse: React.FC<{
  centerSec: number;
  durationSec?: number;
}> = ({ centerSec, durationSec = 0.34 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const half = durationSec / 2;
  if (t < centerSec - half || t > centerSec + half) return null;

  const local = (t - (centerSec - half)) / durationSec;
  const intensity = Math.sin(local * Math.PI);
  const barOffset = ((frame * 37) % 100) * 18;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 58 }}>
      {/* CRT horizontal scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.34) 0px, rgba(0,0,0,0.34) 2px, transparent 2px, transparent 5px)",
          opacity: intensity * 0.85,
        }}
      />
      {/* Horizontal chromatic tear band */}
      <div
        style={{
          position: "absolute",
          top: barOffset,
          left: 0,
          right: 0,
          height: 64,
          background:
            "linear-gradient(90deg, rgba(255,0,80,0.28), rgba(0,240,255,0.28), rgba(255,255,255,0.18))",
          mixBlendMode: "screen",
          opacity: intensity * 0.9,
          filter: "blur(4px)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Cinematic Closing Curtain & Screen Darkening (43.40s - 46.80s)
 * Smoothly closes top/bottom cinema shutters & darkens the MV to pure obsidian black
 * before the Blender 3D "AI Motion" + Antigravity Logo emerges.
 */
export const ClosingCinemaDarken: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < 44.2) return null;

  // Graceful S-curve cinema shutter close (44.4s -> 46.8s) over the final pulled-back code terminal!
  const closeP = interpolate(t, [44.4, 46.8], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth obsidian darkening veil reaching 100% black at 46.7s right as Blender 3D Antigravity emerges!
  const darkOpacity = interpolate(t, [44.3, 46.7], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shutterH = closeP * 965;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 45 }}>
      {/* Soft atmospheric darkening veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#000000",
          opacity: darkOpacity,
        }}
      />
      {/* Top & bottom cinematic closing shutters with feathered inner glow edge */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: shutterH,
          background:
            "linear-gradient(180deg, #000000 0%, #000000 88%, rgba(0,0,0,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: shutterH,
          background:
            "linear-gradient(0deg, #000000 0%, #000000 88%, rgba(0,0,0,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
