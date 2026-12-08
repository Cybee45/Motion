# Prompt Cookbook — Contoh Prompt Siap Pakai

Setelah skill `ai-motion-code-mv` terpasang di agent AI kamu (Antigravity, Claude Code, Codex, Cursor, atau Hermes), cukup kirim prompt natural seperti contoh di bawah ini—agent akan otomatis membaca `SKILL.md` dan menjalankan seluruh pipeline secara end-to-end!

---

## 1. Prompt Lengkap (Music Video × JavaScript + Python + Outro 3D)

```text
Buatkan video 9:16 (1080p, 30fps) Music Video × 3D Code Typography pakai skill ai-motion-code-mv:
- Lagu YouTube: https://youtu.be/<VIDEO_ID>
- Potongan detik: 2:11 - 3:01
- Lirik resmi: ./Lyric.txt
- Bahasa kode: JavaScript + Python (bergantian dengan MV close-up fokus penyanyi)
- Alur: mulai dari scene MV dulu, bergantian mulus dengan full-bleed 3D macro code (tanpa card/kotak PPT), lalu setelah detik 0:37 masuk ke code sampai selesai
- Tipografi MV: variasi di belakang penyanyi (pakai alpha matte), mengapit kiri-kanan wajah, dan atas frame (tanpa 3D pelangi AI slop)
- Footage MV: upscale HD natural tanpa merusak wajah (Real-ESRGAN)
- Penutup: musik fade-out + layar menutup gelap + tampilkan logo 3D dari ./logo.png di atas teks 3D "AI Motion" (render Blender Cycles)
- Render final pakai Google Colab GPU dan simpan hasilnya di folder out/
```

---

## 2. Prompt Ganti Bahasa Pemrograman (TypeScript + Rust, Tema Cyberpunk Gelap)

```text
Pakai skill ai-motion-code-mv untuk membuat reel 9:16 30 detik dari lagu https://youtu.be/<VIDEO_ID> detik 0:45 - 1:15.
Lirik ada di ./lyrics.txt.
Gunakan TypeScript di Act 2 dan Rust di Act 4 dengan full-bleed 3D macro OLED camera (sudut miring berganti tiap bait, ketikan sinkron vokal + SFX keyboard mekanikal).
Tutup video dengan terminal cargo run selesai, musik mengecil ke 0, dan outro 3D teks "Code & Sound" dari Blender Cycles.
```

---

## 3. Prompt Mode Cepat (Hanya Local Render — Tanpa Colab / Tanpa 3D Outro)

```text
Gunakan skill ai-motion-code-mv untuk membuat video 9:16 1080p dari video lokal ./mv_clip.mp4 dan lirik ./Lyric.txt.
Alternasi MV close-up + tipografi editorial (kiri-kanan & atas) dengan Full-Bleed 3D Macro Python OLED code.
Tidak perlu outro 3D Blender—tutup langsung dengan terminal pull-back + musik fade-out, lalu verifikasi frame QA dan render lokal ke ./out/.
```

---

## 4. Prompt Custom Brand 3D Outro Saja (Blender Cycles PBR)

```text
Gunakan script prep_logo_3d.py dan build_blender_outro.py dari skill ai-motion-code-mv untuk membuat outro 3D Blender Cycles 3-pass:
- Logo PNG transparan: ./my_brand_logo.png (posisi di atas)
- Teks 3D di bawahnya: "Studio Nova" (material satin platinum, bukan warna pelangi)
- Pasang di komposisi Remotion sebagai penutup 4.5 detik dengan sapuan cahaya studio & sub-bass resolve.
```

---

## 5. Prompt Tambah Pembuka 3D Synthesis Intro (Anti-Template Proof)

```text
Tambahkan pembuka 3D Blender Cycles (7.5 detik) sebelum video utama ./out/my_code_mv.mp4 menggunakan arsitektur 3D intro di skill ai-motion-code-mv:
- 5 chip kaca 3D (YouTube, Remotion, Blender, Colab, Lyric.txt) melayang lalu tersedot spiral ke logo 3D ./logo.png
- Keluarkan tombol Play segitiga 3D dari samping lalu zoom menembus portal langsung memutar video utama
- Pakai audio pre-roll lagu tersaring low-pass yang terbuka jernih tepat saat menembus segitiga Play.
```
