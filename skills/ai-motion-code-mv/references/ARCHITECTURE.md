# Technical Architecture — AI Motion Code × Music Video Pipeline

## 1. Visual Compositing Stack (Bottom → Top)

```text
Z=60  FilmBurnOverlay (organic radial + diagonal bokeh screen blend, NO hard scratch lines)
Z=58  CRTGlitchPulse (brief 0.26–0.34s horizontal scanline + chromatic tear band)
Z=55  Blender3DOutro (3-pass Cycles PBR RGBA crossfade: Pass A -> B -> C + volumetric aura)
Z=45  ClosingCinemaDarken (S-curve top/bottom cinema shutters + obsidian veil)
Z=30  FullBleedCodeStage (2200×2000 infinite OLED plane, 3D multi-angle CameraKeyframe[], active reflection)
Z=22  EditorialMVLyrics layer="front" (flanked left/right, wide-tracked mid-frame, stark upper headline)
Z=14  Atmospheric Cinema Vignette (radial edge framing, zero boxy borders)
Z=11  Foreground Singer Cutout (<OffthreadVideo transparent /> — BiRefNet VP9 Alpha WebM, 1:1 locked scale!)
Z=08  EditorialMVLyrics layer="behind" (monumental Playfair Display / stark sans physically behind subject!)
Z=04  HD Upscaled Background MV (<OffthreadVideo /> — Real-ESRGAN 1344×1920 + 35mm fine grain)
```

---

## 2. Full-Bleed 3D Macro Camera Mathematics (`FullBleedCodeStage.tsx`)

Instead of shrinking a window card to fit `1080×1920`, the editor lives on a `2200×2000` plane whose center `(1100, 1000)` is anchored to the viewport center, transformed via:

```css
transform: scale(cam.scale)
           rotateX(cam.rotX) rotateY(cam.rotY) rotateZ(cam.rotZ + breatheRot)
           translate3d(-focusX + breatheX, -focusY + breatheY, 0px);
```

Where `focusX, focusY` smoothly blend between the live glowing cursor coordinates (`cursorPlaneX - 42, cursorPlaneY`) and the full stanza overview anchor (`overviewX, overviewY`) via `cam.focusCursor ∈ [0, 1]`.

### Why This Looks Filmed Instead of Generated
- **Oblique Swoop-In (`scale: 1.08–1.24`, `rotY: ±20–24°`):** Establishes physical glass perspective.
- **Extreme Macro Lock (`scale: 2.0–2.3×`, `focusCursor: 1.0`):** Single typed words fill 60–75% of screen width while surrounding syntax naturally bleeds past the edges.
- **Opposite-Sign Angle Flips (`+rotY ↔ -rotY`):** Prevents visual fatigue across long vocal passages.
- **Per-Word Cadence (`CodeToken[]`):** Each word types in an `Easing.out(Easing.quad)` burst bound to `[word.startSec, word.endSec]` from `forced_lyrics.json`.
- **Active-Line Inverted Glass Reflection:** Renders ONLY the active line flipped `scaleY(-1)` with `opacity: 0.24`, `blur(1.9px)`, and a vertical gradient alpha mask.

---

## 3. Natural HD Upscaling Without Wax/Plastic AI Artifacts

Cropping a close-up 9:16 portrait from a 1080p (or 2×2 quad) music video often starts around `360×516` pixels (~3.7× upscale).
- **Avoid `GFPGAN` / heavy face restoration:** Produces uncanny waxy skin textures and unstable temporal expressions.
- **Use `realesr-general-x4v3` blended with `realesr-general-wdn-x4v3` at conservative `dn = 0.25`** via pure-PyTorch `SRVGGNetCompact` (avoids broken `basicsr` / `torchvision.transforms.functional_tensor` errors on Python 3.12+).
- Downscale cleanly from `4×` to `1344×1920` via `cv2.INTER_AREA` and restore subtle organic motion texture with FFmpeg `noise=alls=4:allf=t+u`.

---

## 4. Behind-the-Singer Depth Masking (`BiRefNet` + Remotion `<OffthreadVideo transparent />`)

1. Segment each HD MV frame using `rembg` (`birefnet-portrait` on CUDA) at `672×960`, upsample to `1344×1920`, apply Gaussian feather (`5×5, sigma=1.2`).
2. Apply **3-frame temporal EMA smoothing** (`0.22 * a[t-1] + 0.56 * a[t] + 0.22 * a[t+1]`) to eliminate hair/edge flicker.
3. Encode with `libvpx-vp9 -pix_fmt yuva420p -crf 26 -b:v 0`.
4. Render in Remotion using `<OffthreadVideo transparent muted />` sharing the **exact same `scale` & `transformOrigin`** as the background `<OffthreadVideo />`.
5. **Crucial `<Sequence>` Gotcha:** `useCurrentFrame()` resets to `0` inside `<Sequence from={N}>`, so always pass `globalOffsetSec={N / fps}` into `<EditorialMVLyrics layer="behind" />`!

---

## 5. Precision Blender 3.6+ Cycles PBR 3D Logo Projection

- Converting a 2D Curve to Mesh in Blender automatically generates a perimeter-wrapped `UVMap`. **Delete all `uv_layers`** after `convert(target="MESH")` and wire `TexCoord.Generated -> ShaderNodeMapping -> ImageTexture` using a **100% full-canvas Voronoi nearest-pixel color texture** (`prep_logo_3d.py`) so gradients map cleanly front-to-back across deep pillow bevels (`bevel_depth = 0.078`, `bevel_resolution = 18`, `Clearcoat = 1.0`).
- For 3D brand text below the logo, use a clean **non-variable TTF font** + `EdgeSplit(34°)` modifier (variable OpenType fonts can produce sharp miter spikes when beveled!).

---

## 6. Google Colab Pro Cloud Render Protocol & Known Gotchas

- **Direct HTTPS YouTube downloads:** Prefer `-f "137+140/248+140"` (HLS Premium formats like `616` can occasionally download audio-only).
- **Whisper on Colab CUDA 13:** Use `openai-whisper` / `stable-ts` (pure PyTorch) instead of `faster-whisper`/`ctranslate2` (which looks for `libcublas.so.12`).
- **Slim Uploads (`< 4 MB` each):** Split code+sfx and 3D assets to avoid `colab upload` HTTP write timeouts; keep heavy HD videos directly on Colab.
- **`bundle.js.map` Stub:** When stripping source maps, always write `{"version":3,"sources":[],"names":[],"mappings":""}` to `/content/remotion_bundle/bundle.js.map` so Remotion's `prepareServer` succeeds.
- **Detached Rendering (`nohup`):** Launch renders detached (`start_new_session=True`), use `--concurrency=4` on 8-vCPU High-RAM / L4 runtimes, verify final output via `ffprobe`, and always run `colab stop` afterward.

---

## 7. Optional Extension — 3D Asset-Synthesis Proof Intro (7.5s Blender Cycles GPU)

To prove a video is real multi-tool engineering (not a CapCut template), prepend a **7.50-second (225-frame) full 3D Blender Cycles CUDA animation** rendered on Colab L4 GPU:
1. **5 Thick Beveled Smoked-Glass Monolith Chips** (`YouTube`, `Remotion`, `Blender`, `Colab`, `Lyric.txt`) levitate in 3D space with real shallow DOF & chrome edges.
2. **Gravitational Spiral Absorption:** All 5 chips orbit along accelerating logarithmic spirals straight into the sculpted 3D brand core, flashing brand-colored core lights on impact.
3. **Dual Tilted Orbital Prism Rings & Side Ejection:** Brand core steps back-left while ejecting a dark-titanium beveled **3D Play Triangle (`▶`)** from its flank displaying the MV opening frame live inside.
4. **Whip-Zoom Portal Dive-In + Continuous Filtered Audio:** Camera accelerates straight through the 3D Play Triangle (`f186 → f225`) with a 10-frame optical crossfade directly into frame 0 of the main MV, paired with a `7.50s` pre-roll audio segment swept smoothly from `380 Hz` low-pass to `20 kHz` crystal clarity right at the portal pierce.
