# AI Motion — Code × Music Video Rules

When building motion graphics, product promos, or Music Video × 3D Code Typography videos with this plugin:

0. **Mandatory Phase 0 — Brainstorming & Planning First (NEVER SKIP)**
   - Before writing any Remotion/Blender/SFX code on a new motion request, ALWAYS run **Phase 0 Pre-Production** (`skills/motion-preproduction-gate/SKILL.md`): (a) dissect reference videos visually (dense frame grid) & acoustically (transient/frequency spectrum), (b) audit project assets while elevating ordinary UI into flagship motion design and strictly redacting any client names/NIMs/private footers, (c) present a timecoded Storyboard + Anti-Bot Organic Audio Blueprint, and (d) pause for user confirmation before implementation or rendering.

1. **Strictly Frame-Driven & Deterministic (Remotion)**
   - Drive every motion from `useCurrentFrame()` and `useVideoConfig()` via `interpolate()`, `spring()`, and `Easing`.
   - Never use CSS `transition`, CSS `@keyframes`, `requestAnimationFrame`, `setTimeout`, or unseeded `Math.random()`.
   - Always clamp `interpolate()` with `{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }`.
   - Inside `<Sequence from={N}>`, always pass `globalOffsetSec={N / fps}` to lyric components so behind-subject and foreground timing stay 100% frame-locked.

2. **Anti-Slop Code Typography (Full-Bleed 3D Macro OLED — Zero Cards)**
   - Never render code inside a floating rounded macOS/Canva window card or PPT slide box.
   - Always use an infinite full-bleed dark OLED plane (`2200×2000`, `#06080E`) extending beyond all four edges of `1080×1920`.
   - Always choreograph dynamic multi-angle `CameraKeyframe[]` (oblique side swoop-in `rotY ±20–24°`, extreme macro cursor lock `scale 2.0–2.3×`, opposite angle flips at phrase breaks, and poetic pull-out to terminal at the finale).
   - Always type **word-by-word (`CodeToken[]`)** using `Easing.out(Easing.quad)` synced to forced-aligned ground-truth vocal timestamps—never stiff linear per-line typing.
   - Include inverted glass reflection (`scaleY(-1)` + vertical fade mask) directly beneath ONLY the active line, glowing beam cursor, shallow edge DOF blur, and per-word mechanical keyboard SFX.

3. **Anti-Slop Editorial MV Subtitles (Varied Depth & Monochrome Discipline)**
   - Never stack every subtitle monotonously at the bottom like YouTube captions, and never use colorful rainbow 3D AI-slop text.
   - Keep a disciplined editorial palette: off-white/ivory (`#F5F4EF`), restrained warm champagne-gold (`#F6E8BA`), and single-word crimson accent (`#DC2626`) only where emotionally earned.
   - Vary editorial placements across acts:
     - **Behind the singer:** giant classic serif (`Playfair Display`) / stark sans sandwiched between HD footage and BiRefNet VP9 Alpha cutout (`<OffthreadVideo transparent />`).
     - **Flanked left & right** around the singer's face.
     - **Ultra-wide-tracked mid-frame strip** (`letterSpacing: 0.22–0.34em`).
     - **Stark upper-frame headline** + delicate contrast whispers.

4. **Natural HD Upscaling & Mandatory Visual QA**
   - Always verify source video framing (watch out for 2×2 split-screen MVs or off-center subjects!).
   - Upscale tightly cropped MV segments with conservative **Real-ESRGAN (`realesr-general-x4v3`, `dn = 0.25`) + fine organic 35mm film grain**—avoid plastic wax face-restoration (`GFPGAN`).
   - Run `npx tsc --noEmit`, `npx eslint`, and visually inspect rendered keyframe stills across every Act, transition, depth layer, and 3D outro BEFORE launching full 1080p rendering.
   - When using Google Colab Pro cloud runtimes, always launch long renders detached (`nohup`), verify final MP4 via `ffprobe`, and terminate the Colab session (`colab stop`) immediately afterward.
