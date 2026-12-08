import type React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AE_CINEMA } from "./theme";

/**
 * Grand 3D Outro (45.20s - 50.00s):
 * Displays our authentic Blender 3.6.12 Cycles PBR 3D vertical lockup:
 *   [ABOVE] Official Sculpted Optical-Glass 3D Antigravity Logo (exact silhouette & multi-color gradient)
 *   [BELOW] Architectural Satin-Platinum 3D "AI Motion" typography
 * Smoothly glides across 3 raytraced studio lighting passes (Pass A -> Pass B -> Pass C)
 * as the final code screen closes into obsidian darkness and the music fades softly to silence.
 */
export const Blender3DOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < 45.0) return null;

  // Optical reveal emerging smoothly while the final code screen darkens (45.2s -> 46.9s)
  const reveal = interpolate(t, [45.2, 46.9], [0, 1], {
    easing: AE_CINEMA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle closing stillness fade at the very end (49.25s -> 50.0s)
  const finalFade = interpolate(t, [49.25, 50.0], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = reveal * finalFade;

  // Real 3-pass raytraced studio softbox reflection sweep (Pass A left -> Pass B center -> Pass C right)
  const passA = interpolate(t, [45.2, 47.0, 47.7], [1, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const passB = interpolate(t, [46.1, 47.3, 48.6], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const passC = interpolate(t, [47.4, 48.8, 50.0], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slow luxury telephoto studio push-in + optical rack-focus blur -> razor crisp
  const scale = interpolate(t, [45.2, 50.0], [0.88, 1.03], {
    easing: AE_CINEMA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rackBlur = interpolate(reveal, [0, 0.85, 1], [14, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtleTiltY = interpolate(t, [45.2, 50.0], [-4.0, 3.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Restrained atmospheric obsidian-prism ambient aura behind the 3D Antigravity emblem
  const auraOpacity = reveal * finalFade * 0.52;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 55,
      }}
    >
      {/* Subtle studio ambient rim aura matching Antigravity's emerald-amber-blue palette */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 48% 40%, rgba(251,146,60,0.16) 0%, rgba(59,130,246,0.22) 38%, transparent 70%)",
          filter: "blur(76px)",
          opacity: auraOpacity,
          transform: `scale(${interpolate(t, [45.2, 50.0], [0.85, 1.12])})`,
        }}
      />

      {/* Authentic Blender 3.6.12 Cycles PBR 3D Stacked Lockup (Antigravity Logo ABOVE + AI Motion BELOW) */}
      <div
        style={{
          position: "relative",
          width: 760,
          height: 760,
          opacity,
          transform: `perspective(1200px) rotateY(${subtleTiltY}deg) scale(${scale})`,
          filter:
            rackBlur > 0.1
              ? `blur(${rackBlur}px) brightness(1.06) contrast(1.06)`
              : "brightness(1.06) contrast(1.06)",
        }}
      >
        <Img
          src={staticFile("bleachers_code_mv/3d/antigravity_outro_passA.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: passA,
          }}
        />
        <Img
          src={staticFile("bleachers_code_mv/3d/antigravity_outro_passB.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: passB,
          }}
        />
        <Img
          src={staticFile("bleachers_code_mv/3d/antigravity_outro_passC.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: passC,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
