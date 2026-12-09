# AI Motion — Music Video × 3D Code Typography Skill

> **Agent Skill & Plugin siap pakai** untuk **Google Antigravity, Claude Code, OpenAI Codex, Cursor, Windsurf, dan Hermes Agent** — cukup beri prompt berisi link lagu, potongan detik, dan lirik, lalu AI agent akan otomatis membangun video vertikal **9:16 1080p** yang memadukan **Music Video HD (dengan tipografi di belakang penyanyi)** + **Full-Bleed 3D Macro OLED Code Typography** + **Outro 3D Blender Cycles PBR**.

![AI Motion v2 Visual Showcase](./assets/demo/demo_v2_showcase.jpg)

---

## Demo Contoh Hasil (v2 — Full 50s Music Video × 3D Code)

<table>
  <tr>
    <td width="290" align="center">
      <a href="./assets/demo/Bleachers_Code_MV_9x16_1080p_v2.mp4">
        <img src="./assets/demo/demo_v2_preview.gif" alt="Demo Preview GIF — AI Motion Code MV v2" width="260" />
      </a>
      <br />
      <sub><i>Highlight animasi (tanpa audio) — klik untuk membuka MP4 Full HD</i></sub>
    </td>
    <td valign="top">
      <h3>🎬 Tonton Video Demo Lengkap (1080×1920 · 30fps · Full Audio &amp; SFX)</h3>
      <p>
        <strong>File Demo:</strong> <a href="./assets/demo/Bleachers_Code_MV_9x16_1080p_v2.mp4"><code>assets/demo/Bleachers_Code_MV_9x16_1080p_v2.mp4</code></a> (<a href="https://raw.githubusercontent.com/Cybee45/Motion/main/assets/demo/Bleachers_Code_MV_9x16_1080p_v2.mp4">Direct Stream / Download MP4</a>)<br />
        <strong>Spesifikasi:</strong> <code>1080×1920 (9:16)</code> · <code>30 fps</code> · <code>50.00 detik</code> · <code>H.264 CRF 17 (5.19 Mbps)</code> · <code>AAC 48kHz Stereo</code> · <code>30.92 MB</code>
      </p>
      <ul>
        <li><strong>Act 1 (0:00–0:06.3) MV Close-Up:</strong> Footage HD penyanyi + teks kiri-kanan wajah + serif raksasa <code>HEAVY GAZE</code> <strong>di belakang kepala penyanyi</strong> (BiRefNet alpha matte).</li>
        <li><strong>Act 2 (0:06.3–0:15.3) JavaScript 3D OLED:</strong> Kamera makro full-bleed tanpa card, menyapu masuk miring, zoom ke kursor, pantulan kaca terbalik, popup autocomplete &amp; ketukan tombol mekanikal.</li>
        <li><strong>Act 3 (0:15.3–0:23.6) Chorus MV:</strong> Strip <em>wide-tracked</em> → <code>HAUNTED HOME</code> di belakang penyanyi → lirik mengapit wajah kiri-kanan.</li>
        <li><strong>Act 4 (0:23.6–0:32.1) Python 3D OLED:</strong> Sudut kamera 3D berbalik arah, ketikan sinkron vokal per kata, garis gelombang merah &amp; Error Lens.</li>
        <li><strong>Act 5 (0:32.1–0:36.9) Climax MV:</strong> Berhenti tepat di <code>0:37</code> dengan headline atas editorial + aksen crimson tunggal.</li>
        <li><strong>Act 6 (0:36.9–0:50.0) Final Code &amp; Blender 3D Outro:</strong> Kembali ke kode sampai selesai, pull-back ke terminal, musik fade-out + layar menutup gelap → muncul logo 3D <strong>Blender Cycles PBR</strong>.</li>
      </ul>
    </td>
  </tr>
</table>

> **Tips GitHub:** Klik langsung [`Bleachers_Code_MV_9x16_1080p_v2.mp4`](./assets/demo/Bleachers_Code_MV_9x16_1080p_v2.mp4) atau buka [Direct Stream / Download MP4](https://raw.githubusercontent.com/Cybee45/Motion/main/assets/demo/Bleachers_Code_MV_9x16_1080p_v2.mp4) untuk memutar video demo resolusi penuh beserta audio lagu, ketukan keyboard mekanikal, dan transisi SFX-nya.

---

## Apa yang Membuat Skill Ini Berbeda? (Anti-Slop Architecture)

Banyak generator video AI menghasilkan tampilan kaku seperti slide PPT/Canva atau teks 3D warna-warni generik. Skill ini mengunci standar sinematik di dalam [`SKILL.md`](./skills/ai-motion-code-mv/SKILL.md) dan [`rules/AGENTS.md`](./rules/AGENTS.md):

1. **Zero Floating Card / Zero Canva Box:** Kode dirender di atas bidang OLED tak terbatas (`2200×2000 px`, `#06080E`) yang menembus keempat tepi layar—bukan jendela macOS kotak di tengah layar.
2. **Kamera 3D Multi-Angle Dinamis (`CameraKeyframe[]`):** Menyapu masuk dari sudut samping jauh (`rotY ±24°`), menukik *extreme macro* (`scale 2.0–2.3×`) mengikuti kursor, membalik sudut di tiap bait, lalu menarik mundur ke terminal di penutup.
3. **Ketikan Seirama Vokal Per Kata (`CodeToken[]`):** Setiap kata disinkronkan langsung ke timestamp milidetik dari `Lyric.txt` via *forced alignment* (`stable-ts` Whisper `turbo`), bukan animasi ketik linear kaku.
4. **Tipografi MV Editorial Berlapis Kedalaman:** Kombinasi teks **di belakang penyanyi** (potongan transparan VP9 Alpha dari `BiRefNet-Portrait`), mengapit kiri-kanan wajah, *wide-tracked* tengah frame, dan headline atas—monokrom elegan tanpa 3D pelangi.
5. **Upscale HD Natural (Anti-Wajah Plastik):** Memakai **Real-ESRGAN (`realesr-general-x4v3`, `dn = 0.25`)** + *fine 35mm film grain* untuk menajamkan footage penyanyi close-up tanpa efek lilin/wax.
6. **Outro 3D Blender Cycles PBR Presisi:** Mengekstrak kontur sub-piksel & tekstur gradasi penuh (*Voronoi fill*) dari PNG logo apa saja, memahat bevel *optical clearcoat glass* di Blender 3.6+ dalam 3 pass sapuan cahaya studio.

---

## Arsitektur Pipeline 6 Tahap

```mermaid
flowchart LR
    P0["0. Mandatory Pre-Production\n(Forensic Ref + Asset Audit + Plan Approval)"] --> A["1. Source Media & Alignment\n(Brand Assets / MV + Forced Align)"]
    A --> B["2. Visual Upgrade & Matte\n(Real-ESRGAN / BiRefNet / 3D / Privacy Crop)"]
    B --> C["3. Organic Anti-Bot Audio\n(Physical-Modeling Foley + Mastering)"]
    C --> D["4. Remotion 30/60fps Build\n(Zero PPT · Speed-Graph Physics)"]
    D --> E["5. Mandatory Visual QA\n(tsc + 12 Keyframe Visual Check)"]
    E --> F["6. Final 1080p Render\n(Local or Detached Colab GPU + ffprobe)"]
```

---

## Cara Instalasi Skill (Pilih Agent AI Kamu)

### 1. Google Antigravity *(Direkomendasikan — Plugin Lengkap dengan Rules & Skill)*
Clone langsung ke folder plugin Antigravity agar `SKILL.md` dan `rules/AGENTS.md` aktif otomatis di semua sesi:

```bash
# Windows (PowerShell)
git clone https://github.com/Cybee45/Motion.git "$env:USERPROFILE\.gemini\config\plugins\ai-motion-code-mv"

# macOS / Linux
git clone https://github.com/Cybee45/Motion.git ~/.gemini/config/plugins/ai-motion-code-mv
```

### 2. Claude Code / Cursor / Codex / Windsurf / Hermes Agent *(Standar Universal `.agents/skills`)*
Cukup salin folder `skills/ai-motion-code-mv` ke direktori skill global atau proyekmu:

```bash
# Global (berlaku di semua proyek)
git clone https://github.com/Cybee45/Motion.git /tmp/Motion
cp -r /tmp/Motion/skills/ai-motion-code-mv ~/.agents/skills/ai-motion-code-mv
# (Untuk Claude Code bisa juga ke ~/.claude/skills/ai-motion-code-mv)
```

Atau install langsung di dalam 1 workspace proyek:
```bash
git clone https://github.com/Cybee45/Motion.git /tmp/Motion
mkdir -p .agents/skills
cp -r /tmp/Motion/skills/ai-motion-code-mv .agents/skills/ai-motion-code-mv
```

---

## Prasyarat Lingkungan (Prerequisites)

| Tool | Fungsi | Wajib? |
|---|---|---|
| **Node.js 20+ & Remotion 4.x** | Engine motion graphics React/TS (`@remotion/cli`, `@remotion/media`, `@remotion/google-fonts`) | **Wajib** |
| **FFmpeg & FFprobe** | Ekstraksi frame, audio, encoding H.264/VP9 Alpha, verifikasi output | **Wajib** |
| **Python 3.10+** (`numpy`, `pillow`, `opencv-python`) | Generator SFX, prep kontur logo 3D, helper bundle | **Wajib** |
| **Google Colab Pro CLI (`colab`)** + GPU (`L4`/`T4`) | Upscale Real-ESRGAN, BiRefNet matte, Whisper forced align, & cloud render cepat | Direkomendasikan *(bisa lokal jika punya GPU NVIDIA)* |
| **Blender 3.6+ (Cycles)** | Render outro 3D PBR logo + teks brand (dan opsional intro 3D) | Opsional *(hanya jika pakai outro/intro 3D)* |

### Setup Cepat Proyek Remotion Baru (Jika Belum Punya)
```bash
npx create-video@latest my-ai-motion
cd my-ai-motion
npm install @remotion/media @remotion/google-fonts @remotion/transitions zod
```

---

## Cara Menggunakan Skill — Tinggal Prompt!

Setelah skill terpasang, kamu **tidak perlu coding manual dari awal**. Cukup siapkan:
1. Link YouTube lagu (atau file video lokal `.mp4`) + rentang detik yang diinginkan.
2. File `Lyric.txt` berisi lirik resmi potongan lagu tersebut (sangat disarankan agar 100% akurat).
3. *(Opsional)* File logo transparan `.png` jika ingin menampilkan outro 3D brand sendiri.

Lalu kirim prompt seperti contoh di bawah ini ke agent AI-mu:

### Contoh Prompt Siap Pakai (Copy-Paste)
```text
Gunakan skill ai-motion-code-mv untuk membuat video 9:16 (1080p, 30fps):
- Lagu YouTube: https://youtu.be/<VIDEO_ID>
- Rentang detik: 2:11 - 3:01
- Lirik resmi: ./Lyric.txt
- Bahasa kode: JavaScript + Python (bergantian mulus dengan MV close-up fokus penyanyi)
- Alur: mulai dari scene MV dulu, masuk ke full-bleed 3D macro code (tanpa card/kotak PPT),
  dan setelah detik 0:37 masuk kembali ke code sampai selesai
- Tipografi MV: variasi di belakang penyanyi (alpha matte), kiri-kanan wajah, dan atas frame
  (monokrom editorial, jangan 3D pelangi)
- Footage penyanyi: upscale HD natural (Real-ESRGAN) tanpa merusak tekstur wajah
- Penutup: musik fade-out + layar menutup gelap + logo 3D dari ./logo.png di atas teks 3D "AI Motion" (Blender Cycles)
- Render final 1080p lewat Google Colab GPU dan simpan hasilnya di folder out/
```

> Lihat koleksi lengkap variasi prompt lainnya (TypeScript + Rust, mode render lokal tanpa Colab, custom outro 3D saja, hingga tambahan pembuka 3D synthesis intro) di **[`PROMPT_COOKBOOK.md`](./skills/ai-motion-code-mv/references/PROMPT_COOKBOOK.md)**.

### Parameter yang Bisa Kamu Ubah Bebas Lewat Prompt
- **Bahasa Pemrograman:** JavaScript, TypeScript, Python, Rust, Go, C++, SQL, Bash, atau kombinasi 2–3 bahasa dalam satu video.
- **Rasio & Durasi:** Default `9:16` (`1080×1920`, Reels/TikTok/Shorts), bisa juga `16:9` (`1920×1080`) atau `1:1` (`1080×1080`).
- **Pola Pergantian Act:** Kamu bebas tentukan kapan MV tampil dan kapan Kode tampil (misal: *"MV hanya di chorus"*, *"kode mulai detik 0:08 sampai 0:20"*, atau *"setelah 0:37 full code sampai selesai"*).
- **Branding Outro 3D:** Ganti `./logo.png` dan teks `"AI Motion"` dengan logo & nama brand/channel-mu sendiri.
- **Mode Render:** Lokal (CPU/GPU sendiri) atau Cloud (**Google Colab Pro L4/T4** agar laptop ringan tidak berat).

---

## Struktur Repository

```text
Motion/
├── README.md                                  # Panduan lengkap, demo v2, instalasi & cara pakai
├── plugin.json                                # Manifest plugin native Google Antigravity
├── rules/
│   └── AGENTS.md                              # Aturan anti-slop, kamera 3D, editorial lyrics & QA
├── assets/
│   ├── logo.svg                               # Ikon plugin AI Motion
│   └── demo/
│       ├── Bleachers_Code_MV_9x16_1080p_v2.mp4  # Video demo hasil akhir v2 (tanpa intro 3D)
│       ├── demo_v2_showcase.jpg                 # Strip showcase 6 frame kunci dari v2
│       └── demo_v2_preview.gif                  # Preview animasi ringan dari v2
└── skills/
    ├── motion-preproduction-gate/
    │   └── SKILL.md                           # Gerbang wajib Phase 0: Brainstorming & Planning sebelum coding motion
    └── ai-motion-code-mv/
        ├── SKILL.md                           # Instruksi inti otonom untuk AI Agent (6 fase lengkap)
        ├── references/
        │   ├── ARCHITECTURE.md                # Arsitektur teknis Z-stack, kamera 3D, HD & Colab gotchas
        │   └── PROMPT_COOKBOOK.md             # Kumpulan contoh prompt siap pakai
        ├── templates/
        │   └── remotion/                      # Template komponen React/TSX terverifikasi
        │       ├── FullBleedCodeStage.tsx     # Engine 3D Macro OLED Editor tanpa card
        │       ├── EditorialMVLyrics.tsx      # Tipografi editorial dual-layer (behind + front)
        │       ├── OpticalTransitions.tsx     # Analog Film Burn, CRT Glitch, Closing Cinema Shutter
        │       ├── Blender3DOutro.tsx         # Crossfade 3-pass raytraced studio light sweep
        │       ├── theme.ts                   # Font Google, kurva easing AE, palet syntax OLED
        │       ├── codeTimeline.example.ts    # Contoh struktur CodeToken[] & CameraKeyframe[]
        │       ├── CodeMVComposition.example.tsx # Contoh master komposisi dengan LayeredHDSingerAct
        │       └── entry.tsx                  # Single-composition entry untuk slim Colab bundle
        └── scripts/                           # Script CLI Python & Blender portabel
            ├── force_align_lyrics.py          # stable-ts Whisper turbo forced alignment -> JSON
            ├── build_hd_mv_and_matte.py       # Real-ESRGAN (dn=0.25) HD + BiRefNet VP9 Alpha WebM
            ├── prep_logo_3d.py                # Ekstrak kontur sub-piksel + Voronoi full-canvas gradient
            ├── build_blender_outro.py         # Blender 3.6+ Cycles PBR 3D logo + teks (3 pass)
            ├── gen_tactile_sfx.py             # Generator 10 WAV SFX mekanikal & sinematik
            └── colab_render_helper.py         # Split slim bundle (<4MB) untuk upload Colab bebas timeout
```

---

## Panduan Menjalankan Script Manual (Opsional / Developer)

Jika ingin menjalankan tahap-tahap tertentu secara manual tanpa lewat agent:

```bash
# 1. Forced-align Lyric.txt ke audio lagu -> forced_lyrics.json
python skills/ai-motion-code-mv/scripts/force_align_lyrics.py \
  --audio mv_source.mp4 --lyrics Lyric.txt --out forced_lyrics.json

# 2. Upscale HD natural + BiRefNet foreground alpha matte (jalankan di GPU)
python skills/ai-motion-code-mv/scripts/build_hd_mv_and_matte.py \
  --source mv_source.mp4 --segments segments.json --out-dir ./public/my_mv/hd

# 3. Generate 10 WAV SFX mekanikal & transisi
python skills/ai-motion-code-mv/scripts/gen_tactile_sfx.py \
  --out-dir ./public/my_mv/sfx

# 4. Ekstrak kontur & gradasi logo PNG -> render 3-pass Blender Cycles 3D outro
python skills/ai-motion-code-mv/scripts/prep_logo_3d.py \
  --logo ./my_logo.png --out-dir ./work_logo
blender --background --python skills/ai-motion-code-mv/scripts/build_blender_outro.py -- \
  --contour ./work_logo/logo_contour.json \
  --grad-tex ./work_logo/logo_grad_tex.png \
  --brand-text "AI Motion" \
  --font "/path/to/BoldFont.ttf" \
  --out-dir ./public/my_mv/3d
```

---

## Lisensi

Dirilis di bawah lisensi **[MIT](./LICENSE)** — bebas digunakan, dimodifikasi, dan dikembangkan untuk proyek kreatif maupun workflow agent AI lainnya.
