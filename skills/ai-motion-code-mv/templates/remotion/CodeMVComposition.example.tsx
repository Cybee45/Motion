import type React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Blender3DOutro } from "./Blender3DOutro";
import {
  FINALE_CAMERA,
  FINALE_LINES,
  FINALE_TERMINAL,
  JS_AUTOCOMPLETE,
  JS_CAMERA,
  JS_LINES,
  KEYSTROKE_FRAMES,
  PY_AUTOCOMPLETE,
  PY_CAMERA,
  PY_LINES,
} from "./codeTimeline";
import { EditorialMVLyrics } from "./EditorialMVLyrics";
import { FullBleedCodeStage } from "./FullBleedCodeStage";
import {
  ClosingCinemaDarken,
  CRTGlitchPulse,
  FilmBurnOverlay,
} from "./OpticalTransitions";
import { MV_DURATION, MV_FPS } from "./theme";

export { MV_DURATION, MV_FPS };

export interface BleachersCodeMVProps {
  sfx?: boolean;
}

/**
 * Renders one HD-upscaled singer MV act with true 3-layer depth:
 *   1. Real-ESRGAN HD full-frame close-up footage (1344x1920)
 *   2. Behind-the-singer monumental editorial typography (`EditorialMVLyrics layer="behind"`)
 *   3. BiRefNet transparent foreground Jack Antonoff cutout (`<OffthreadVideo transparent />`)
 * Both video layers share the EXACT same breathing scale transform so pixels lock 1:1 with zero drift!
 */
const LayeredHDSingerAct: React.FC<{
  hdSrc: string;
  fgSrc: string;
  globalOffsetSec: number;
  durationSec: number;
  zoomFrom: number;
  zoomTo: number;
}> = ({ hdSrc, fgSrc, globalOffsetSec, durationSec, zoomFrom, zoomTo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localT = frame / fps;

  if (localT < -0.1 || localT > durationSec + 0.1) return null;

  const scale = interpolate(localT, [0, durationSec], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sharedVideoStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "50% 42%",
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Layer A: Real-ESRGAN HD upscaled background footage */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "50% 42%",
          zIndex: 4,
        }}
      >
        <OffthreadVideo src={staticFile(hdSrc)} muted style={sharedVideoStyle} />
      </AbsoluteFill>

      {/* Layer B: Giant Editorial Typography PHYSICALLY BEHIND Jack Antonoff! */}
      <EditorialMVLyrics layer="behind" globalOffsetSec={globalOffsetSec} />

      {/* Layer C: BiRefNet Transparent Foreground Jack Antonoff Cutout (locks 1:1 over giant text!) */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "50% 42%",
          zIndex: 11,
          pointerEvents: "none",
        }}
      >
        <OffthreadVideo
          src={staticFile(fgSrc)}
          transparent
          muted
          style={sharedVideoStyle}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BleachersCodeMV916: React.FC<BleachersCodeMVProps> = ({
  sfx = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Smooth master music volume envelope: rich full clarity through Act 1-6, smoothly fading to 0 at end (43.2s -> 49.85s)
  const musicVolume = interpolate(
    t,
    [0, 0.5, 43.2, 46.8, 49.85, 50.0],
    [0.18, 1.0, 1.0, 0.34, 0.0, 0.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      {/* ================================================================= */}
      {/* MASTER SONG AUDIO (Exact 2:11 - 3:01, 256k AAC, smooth outro fade) */}
      {/* ================================================================= */}
      <Audio
        src={staticFile("bleachers_code_mv/hd/master_audio.m4a")}
        volume={musicVolume}
      />

      {/* ================================================================= */}
      {/* LAYER 1: HD-Upscaled Singer MV Acts (1, 3, 5 -> stops at 0:37!)    */}
      {/* Each act includes real Behind-the-Singer depth masking!           */}
      {/* ================================================================= */}
      {/* ACT 1 MV (0.00s - 6.60s): "I want one ticket out of your heavy gaze" */}
      <Sequence durationInFrames={Math.round(6.6 * MV_FPS)}>
        <LayeredHDSingerAct
          hdSrc="bleachers_code_mv/hd/mv_act1_hd.mp4"
          fgSrc="bleachers_code_mv/hd/mv_act1_fg.webm"
          globalOffsetSec={0}
          durationSec={6.6}
          zoomFrom={1.03}
          zoomTo={1.10}
        />
      </Sequence>

      {/* ACT 3 MV (15.25s - 23.80s): "Running through the halls of your haunted home / toughest part..." */}
      <Sequence
        from={Math.round(15.25 * MV_FPS)}
        durationInFrames={Math.round(8.55 * MV_FPS)}
      >
        <LayeredHDSingerAct
          hdSrc="bleachers_code_mv/hd/mv_act3_hd.mp4"
          fgSrc="bleachers_code_mv/hd/mv_act3_fg.webm"
          globalOffsetSec={Math.round(15.25 * MV_FPS) / MV_FPS}
          durationSec={8.55}
          zoomFrom={1.04}
          zoomTo={1.12}
        />
      </Sequence>

      {/* ACT 5 MV (31.95s - 37.10s -> STOPS CLEANLY AT 0:37!): "Merry Christmas, I'm not yours at all" */}
      <Sequence
        from={Math.round(31.95 * MV_FPS)}
        durationInFrames={Math.round(5.15 * MV_FPS)}
      >
        <LayeredHDSingerAct
          hdSrc="bleachers_code_mv/hd/mv_act5_hd.mp4"
          fgSrc="bleachers_code_mv/hd/mv_act5_fg.webm"
          globalOffsetSec={Math.round(31.95 * MV_FPS) / MV_FPS}
          durationSec={5.15}
          zoomFrom={1.04}
          zoomTo={1.12}
        />
      </Sequence>

      {/* Subtle atmospheric cinema vignette over MV acts (pure optical framing, zero boxes!) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 88% 76% at 50% 44%, transparent 38%, rgba(0, 0, 0, 0.68) 100%)",
          pointerEvents: "none",
          zIndex: 14,
        }}
      />

      {/* ================================================================= */}
      {/* LAYER 2: Foreground Varied Editorial MV Lyrics (Flanked/Mid/Top)  */}
      {/* ================================================================= */}
      <EditorialMVLyrics layer="front" />

      {/* ================================================================= */}
      {/* LAYER 3: Full-Bleed Infinite 3D Macro OLED Code (ZERO CARD!)      */}
      {/* ================================================================= */}
      {/* ACT 2: JavaScript (6.30s - 15.35s) -> carousel.js */}
      <FullBleedCodeStage
        activeFile="carousel.js"
        langBadge="JS"
        langColor="#FBBF24"
        lines={JS_LINES}
        cameraKeyframes={JS_CAMERA}
        autocomplete={JS_AUTOCOMPLETE}
        segmentStartSec={6.3}
        segmentEndSec={15.35}
      />

      {/* ACT 4: Python (23.55s - 32.15s) -> winter_call.py */}
      <FullBleedCodeStage
        activeFile="winter_call.py"
        langBadge="PY"
        langColor="#38BDF8"
        lines={PY_LINES}
        cameraKeyframes={PY_CAMERA}
        autocomplete={PY_AUTOCOMPLETE}
        segmentStartSec={23.55}
        segmentEndSec={32.15}
      />

      {/* ACT 6: Final Python Code (36.85s - 47.00s) -> RIGHT AFTER 0:37 MV STOPS UNTIL CLOSING! */}
      <FullBleedCodeStage
        activeFile="disconnect.py"
        langBadge="PY"
        langColor="#FB7185"
        lines={FINALE_LINES}
        cameraKeyframes={FINALE_CAMERA}
        terminalLogs={FINALE_TERMINAL}
        segmentStartSec={36.85}
        segmentEndSec={47.0}
      />

      {/* ================================================================= */}
      {/* LAYER 4: Organic Optical Transitions (Zero PPT Slides!)           */}
      {/* ================================================================= */}
      {/* Act 1 MV -> Act 2 JS Code (6.30s): Warm Analog Film Burn */}
      <FilmBurnOverlay centerSec={6.3} durationSec={0.68} palette="amber" />

      {/* Act 2 JS Code -> Act 3 Chorus MV (15.35s): Cyan Optical Burst + CRT Pulse */}
      <CRTGlitchPulse centerSec={15.3} durationSec={0.30} />
      <FilmBurnOverlay centerSec={15.35} durationSec={0.54} palette="cyan" />

      {/* Act 3 MV -> Act 4 Python Code (23.55s): Crisp CRT Chromatic Pull */}
      <CRTGlitchPulse centerSec={23.55} durationSec={0.32} />

      {/* Act 4 Python Code -> Act 5 Climax MV (32.15s): Warm Crimson Film Burn */}
      <FilmBurnOverlay centerSec={32.15} durationSec={0.66} palette="crimson" />

      {/* Act 5 MV -> Act 6 Final Code at EXACT 0:37 (36.85s): CRT Pull + Subtle Cyan Flare */}
      <CRTGlitchPulse centerSec={36.85} durationSec={0.32} />
      <FilmBurnOverlay centerSec={36.85} durationSec={0.48} palette="cyan" />

      {/* ================================================================= */}
      {/* LAYER 5: Cinema Closing Darken + Blender 3D Antigravity Outro     */}
      {/* ================================================================= */}
      <ClosingCinemaDarken />
      <Blender3DOutro />

      {/* ================================================================= */}
      {/* LAYER 6: Tactile Mechanical Keyboard & Cinematic Transition SFX   */}
      {/* ================================================================= */}
      {sfx && (
        <Track name="Tactile IDE & Cinema SFX">
          {/* Word-synced mechanical keyboard thocks across JS, Python, and Finale */}
          {KEYSTROKE_FRAMES.map((k, idx) => (
            <Audio
              key={`key-${idx}`}
              name={`Key ${k.kind} ${idx}`}
              from={k.frame}
              src={staticFile(
                k.kind === "enter"
                  ? "bleachers_code_mv/sfx/key_enter.wav"
                  : `bleachers_code_mv/sfx/key_thock_${k.variant}.wav`,
              )}
              volume={k.kind === "enter" ? 0.34 : 0.25}
            />
          ))}

          {/* IDE Micro-Interactions */}
          <Audio
            name="JS Carousel Error Pulse"
            from={Math.round(9.42 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/ide_error.wav")}
            volume={0.28}
          />
          <Audio
            name="JS Die Slow Autocomplete"
            from={Math.round(14.18 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/ide_autocomplete.wav")}
            volume={0.30}
          />
          <Audio
            name="PY Autocomplete Chime"
            from={Math.round(28.58 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/ide_autocomplete.wav")}
            volume={0.30}
          />
          <Audio
            name="PY Call Blocked Error"
            from={Math.round(31.65 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/ide_error.wav")}
            volume={0.32}
          />
          <Audio
            name="Finale Line Closed Chime"
            from={Math.round(41.35 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/ide_autocomplete.wav")}
            volume={0.28}
          />

          {/* Organic Film-Burn & Optical Transition Sweeps */}
          <Audio
            name="Film Burn MV to JS"
            from={Math.round(6.02 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/film_burn_whoosh.wav")}
            volume={0.42}
          />
          <Audio
            name="Optical Burst JS to Chorus MV"
            from={Math.round(15.08 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/film_burn_whoosh.wav")}
            volume={0.40}
          />
          <Audio
            name="Glitch Pull MV to Python"
            from={Math.round(23.32 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/film_burn_whoosh.wav")}
            volume={0.38}
          />
          <Audio
            name="Film Burn Python to Climax MV"
            from={Math.round(31.88 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/film_burn_whoosh.wav")}
            volume={0.42}
          />
          <Audio
            name="Optical Pull 0:37 MV to Final Code"
            from={Math.round(36.60 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/film_burn_whoosh.wav")}
            volume={0.40}
          />

          {/* Deep Dark-Glass Sub Resolve Swell for Blender 3D Antigravity Outro */}
          <Audio
            name="Blender 3D Antigravity Outro Resolve"
            from={Math.round(45.1 * MV_FPS)}
            src={staticFile("bleachers_code_mv/sfx/outro_sub_resolve.wav")}
            volume={0.56}
          />
        </Track>
      )}
    </AbsoluteFill>
  );
};
