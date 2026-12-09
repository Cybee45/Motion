---
name: ai-motion-code-mv
description: Autonomous end-to-end production skill for creating cinema-grade 9:16 Music Video × Full-Bleed 3D Macro OLED Code Typography reels (JavaScript, Python, TypeScript, Rust, etc.) with forced-aligned ground-truth lyrics, Real-ESRGAN natural HD upscaling, BiRefNet behind-the-singer depth matte, organic optical transitions, Blender Cycles PBR 3D brand outro, optional 3D synthesis intro, and local or Google Colab GPU rendering. Use whenever the user asks to create a music typography reel, code-lyric MV edit, behind-subject lyric video, or multi-tool AI Motion video.
---

# AI Motion — Music Video × 3D Code Typography Skill

Use this skill whenever a user asks to produce a **Music Video × Code Typography** video (e.g., 9:16 Reels / TikTok / Shorts or 16:9 widescreen) combining close-up HD singer footage, depth-layered editorial typography, full-bleed 3D macro OLED code typing synced to vocals, organic optical transitions, tactile mechanical SFX, and an optional Blender Cycles 3D outro/intro.

> **Templates & Portable Scripts bundled in this skill directory:**
> - Remotion React/TSX templates: `templates/remotion/`
> - Portable Python / Blender / Colab scripts: `scripts/`
> - Deep technical reference & prompt cookbook: `references/ARCHITECTURE.md`, `references/PROMPT_COOKBOOK.md`

---

## Phase 0 — Mandatory Brainstorming & Planning Gate (NEVER SKIP)

Before writing any code or rendering, ALWAYS complete Pre-Production first (see also bundled `skills/motion-preproduction-gate/SKILL.md`):
1. **Forensic Reference Dissection:** If references are provided, inspect dense frame contact sheets AND audio transient/spectrum profiles (visual speed-graph physics + organic anti-bot foley textures).
2. **Brand / Source & Privacy-Safe Asset Audit:** Gather Song/MV source, ground-truth `Lyric.txt`, framing check, and any project deliverables (strictly redacting client names, NIMs, personal IDs, or private footers).
3. **Storyboard & Organic Sound Plan:** Draft a timecoded Act-by-Act visual, transition, and audio cue blueprint—and **pause for explicit user confirmation** on creative choices before implementing:

Key inputs to align during Phase 0:
1. **Song / MV Source:** YouTube URL (or local `.mp4`/`.mp3`) + exact time window (e.g., `2:11 – 3:01`).
2. **Ground-Truth Lyrics:** Path to `Lyric.txt` or pasted lyrics. *(Strongly prefer official lyrics over blind ASR—heavy instruments cause Whisper to mishear lines!)*
3. **Code Language(s) & Style:** e.g., `JavaScript + Python`, `TypeScript`, `Rust`, `Go`, `C++`, etc.
4. **Act Pacing & Structure:** Default balanced alternation starting with MV:
   - `Act 1` (MV Opening Close-Up + Behind-Singer Editorial Lyrics)
   - `Act 2` (Full-Bleed 3D Macro Code — Language 1)
   - `Act 3` (MV Chorus + Behind-Singer Monumental Serif + Flanked Left/Right Lyrics)
   - `Act 4` (Full-Bleed 3D Macro Code — Language 2)
   - `Act 5` (MV Climax Close-Up)
   - `Act 6` (Final Code Act → Poetic Pull-Back to Live Terminal → Music Fade-Out + Closing Darken → 3D Outro)
   *(Honor any user-specified switch timestamps, e.g., "stop MV at 0:37 and stay in Code until end".)*
5. **Outro Branding (Optional):** Brand text (e.g., `"AI Motion"`) + transparent PNG logo (stacked: 3D logo above text) rendered in Blender Cycles PBR.
6. **Render Target:** Local machine vs **Google Colab GPU (`L4` / `T4`)** via `colab` CLI.

---

## Phase 1 — Source Media Extraction & Exact Word-Level Lyric Forced Alignment

1. **Download Best Direct HTTPS Stream** (avoid HLS Premium streams like YouTube format `616` that can silently drop video):
   ```bash
   yt-dlp --download-sections "*START-END" --force-keyframes-at-cuts \
     -f "137+140/248+140/bestvideo[height>=1080][protocol=https]+bestaudio/best" \
     --merge-output-format mp4 -o "mv_source.mp4" "<YOUTUBE_URL>"
   ```
2. **Inspect Shot Framing First:** Extract a 1-fps contact sheet (`ffmpeg -i mv_source.mp4 -vf "fps=1,scale=320:-2,tile=6x6" -frames:v 1 shots.jpg`) and visually inspect it!
   - Watch for **2×2 split-screen MVs**, wide band shots, or subjects moving horizontally across the frame.
   - Identify exact subject-focused crop coordinates (or dynamic FFmpeg crop pan expression `x='clip(x0 - v*t, minX, maxX)'`) so the singer stays locked close-up across every MV act.
3. **Forced-Align Official Lyrics:** Run `scripts/force_align_lyrics.py --audio mv_source.mp4 --lyrics Lyric.txt --out forced_lyrics.json`.
   - Uses `stable-ts` (`openai-whisper` `turbo` on PyTorch CUDA/CPU) to align every ground-truth word from `Lyric.txt` to exact millisecond timestamps (`start`, `end`) without hallucinating wrong lyrics.

---

## Phase 2 — Natural HD Upscaling & Behind-the-Singer Foreground Matte (GPU)

Process **ONLY the MV act time windows** (skipping code-only ranges cuts GPU time by ~60%):

1. Run `scripts/build_hd_mv_and_matte.py` with your segment config JSON (start/end seconds + crop expression per shot).
   - **Natural HD Upscaling (Anti-Wax/Anti-Plastic):** Pure-PyTorch `SRVGGNetCompact` (`realesr-general-x4v3` + `realesr-general-wdn-x4v3`, conservative denoise blend **`dn = 0.25`**) → `1344×1920` (`INTER_AREA`) + subtle organic 35mm film grain (`noise=alls=4:allf=t+u`) + cinematic contrast/saturation grade. **Never apply `GFPGAN`** to real musicians unless explicitly requested.
   - **Behind-the-Singer Alpha Matte:** `rembg` (`birefnet-portrait` on CUDA, fallback `isnet-general-use`) + 3-frame temporal EMA smoothing (`0.22 / 0.56 / 0.22`) + `1.2` Gaussian edge feather → encode **VP9 Alpha WebM (`libvpx-vp9 -pix_fmt yuva420p`)** for native Remotion `<OffthreadVideo transparent />` support.
   - **Extract Master Audio:** `256k AAC` (`master_audio.m4a`) covering the entire duration.
2. **Mandatory QA:** Inspect the generated `hd_and_matte_qa.jpg` (*Before | Real-ESRGAN HD | Red-BG Cutout*). Fix any off-center crop BEFORE building Remotion scenes!

---

## Phase 3 — Tactile SFX & Precision Blender Cycles PBR 3D Outro

1. **Synthesize Tactile IDE & Cinema SFX:**
   Run `scripts/gen_tactile_sfx.py --out-dir <project>/public/<slug>/sfx` to generate:
   - `key_thock_1.wav` .. `key_thock_5.wav` (5 organic mechanical switch variations)
   - `key_enter.wav`, `ide_autocomplete.wav`, `ide_error.wav`, `film_burn_whoosh.wav`, `outro_sub_resolve.wav`
2. **Sculpt Authentic 3D Brand Outro in Blender 3.6+ Cycles PBR (when requested):**
   - Step A: `scripts/prep_logo_3d.py --logo <logo.png> --out-dir <work>` extracts an exact subpixel marching-squares contour (Gaussian-smoothed) and a 100% full-canvas Voronoi gradient texture (prevents dark/white seam bleed on curved 3D bevels!).
   - Step B: `blender --background --python scripts/build_blender_outro.py -- --contour <contour.json> --grad-tex <grad.png> --brand-text "AI Motion" --font <non-variable-ttf> --out-dir <project>/public/<slug>/3d`
     - **Critical Blender 3.6 Rule:** Remove curve-generated `uv_layers` after `convert(target="MESH")` and wire `TexCoord.Generated -> Mapping -> ImageTexture` so the official multi-color gradient maps cleanly front-to-back across pillow-beveled optical glass (`Clearcoat = 1.0`).
     - Use a clean non-variable TTF font (never variable fonts like `bahnschrift.ttf` which create miter spikes) + `EdgeSplit(34°)` + monochrome brushed satin-platinum metallic material for the text below the logo.
     - Render 3 studio light-sweep RGBA passes (`passA`, `passB`, `passC`) and visually inspect them!

---

## Phase 4 — Build Remotion Composition (From `templates/remotion/`)

Copy `templates/remotion/*` into `<remotion_project>/src/<slug>/` and customize:

1. **`theme.ts`:** Loads `JetBrains Mono`, `Playfair Display` (normal & italic), `Instrument Serif`, `Syne`, `Inter`, defines AE speed-graph bezier curves and Tokyo-Night OLED palette.
2. **`codeTimeline.ts`:**
   - Author poetic, idiomatic code lines reflecting the exact `Lyric.txt` phrases in the requested language(s).
   - Break every line into **`CodeToken[]`** with exact `startSec`/`endSec` from `forced_lyrics.json` so words type in snappy vocal bursts (`Easing.out(Easing.quad)`), NEVER stiff linear streams.
   - Choreograph **`CameraKeyframe[]`** per Code Act:
     - Start wide oblique (`scale 1.08–1.24`, `rotY ±20–24°`, `rotX 13–15°`, `rotZ ∓7–8°`)
     - Swoop tight into extreme macro cursor lock (`scale 2.0–2.3×`, `focusCursor: 1.0`)
     - Flip angles across zero (`+rotY ↔ -rotY`) between stanzas
     - Pull smoothly out (`scale 2.2 → 0.88`, `focusCursor: 0.0`) at the closing Act to reveal the integrated terminal before screen darken!
   - Auto-generate `KEYSTROKE_FRAMES` directly from `CodeToken[]` vocal timestamps.
3. **`FullBleedCodeStage.tsx`:** Infinite `2200×2000` borderless OLED editor plane (ZERO rounded cards/macOS dots!), active-line inverted glass reflection, glowing beam cursor, tight Intellisense popup, shallow DOF edge blur.
4. **`EditorialMVLyrics.tsx`:** Dual-layer (`layer="behind"` & `layer="front"`) varied editorial typography (monochrome ivory + subtle warm gold + single-word crimson emphasis; ZERO YouTube-only captions, ZERO rainbow 3D slop!).
5. **`OpticalTransitions.tsx`:** Organic bokeh `FilmBurnOverlay` (NO hard scratch lines), crisp `CRTGlitchPulse`, and S-curve `ClosingCinemaDarken`.
6. **`Blender3DOutro.tsx`:** Crossfades Cycles `passA -> passB -> passC` studio lighting sweep over closing obsidian darkness while master music fades smoothly to zero.
7. **Register Composition:** Add `<Composition id="..." width={1080} height={1920} fps={30} durationInFrames={...} />` in `src/Root.tsx` and create single-composition `src/<slug>/entry.tsx` for fast slim bundling.

---

## Phase 5 — Mandatory Verification & Visual QA

1. Run static checks:
   ```bash
   npx tsc --noEmit
   npx eslint src/<slug> src/Root.tsx
   ```
2. Clean target dir first (prevents Windows overwrite prompts) and bundle:
   ```bash
   npx remotion bundle src/<slug>/entry.tsx --out-dir=out/qa_<slug>/bundle --enable-multiprocess-on-linux
   ```
3. Render **8–12 representative QA stills** spanning every Act, behind-the-singer depth frame, macro code camera angle, transition peak, terminal pull-back, and Blender 3D outro. **Visually inspect every single still** and fix any crop, clipping, overlap, or timing flaw before final render!

---

## Phase 6 — Final 1080p Render (Local or Google Colab GPU) & Delivery

- **Local Render:**
  ```bash
  npx remotion render out/qa_<slug>/bundle <CompositionId> out/<OutputName>.mp4 \
    --codec=h264 --crf=17 --pixel-format=yuv420p
  ```
- **Google Colab Cloud Render (Recommended for heavy HD + VP9 Alpha compositions):**
  1. Use `scripts/colab_render_helper.py` to split slim bundle archives (`< 4 MB` each, excluding `*.map` and heavy videos already on Colab).
  2. On Colab: extract archives, link HD + VP9 Alpha assets into `public/<slug>/hd/`, write the mandatory 1-line `bundle.js.map` stub (`{"version":3,"sources":[],"names":[],"mappings":""}`), install the exact local `@remotion/cli` version + `npx remotion browser ensure`.
  3. Launch **detached `nohup`** render with `--concurrency=4 --crf=17 --pixel-format=yuv420p`, poll `/content/render.done` (reconnecting automatically if WebSocket drops).
  4. Download final MP4 into the project's `out/` directory, verify streams/duration via `ffprobe`, delete temp QA folders, and **stop the Colab session (`colab stop`)** to conserve compute units.

---

## Optional Extension — 3D Asset-Synthesis Proof Intro (Blender Cycles GPU)

If the user also requests a *"how it was made / anti-template proof"* 3D opening hook (~7.5s) where 3D glass asset chips (YouTube, Remotion, Blender, Colab, Lyric.txt) spiral into a central 3D brand core and eject a 3D Play Triangle (`▶`) that zooms directly into the MV:
- See `references/ARCHITECTURE.md` §7 for the full Blender 3.6 Cycles CUDA (`L4 GPU`) + seamless filtered pre-roll audio & 10-frame portal crossfade workflow.
