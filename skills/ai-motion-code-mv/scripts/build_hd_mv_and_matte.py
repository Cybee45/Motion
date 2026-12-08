#!/usr/bin/env python3
"""
Natural HD Upscaling (Real-ESRGAN general-x4v3, conservative dn=0.25 + fine 35mm grain)
and Behind-the-Singer Alpha Matte Extraction (BiRefNet-Portrait -> VP9 Alpha WebM).

Designed to run on NVIDIA CUDA GPUs (e.g., Google Colab L4/T4) using pure PyTorch SRVGGNetCompact
(zero legacy basicsr/torchvision dependency breakage).

Example segments.json:
[
  {"name": "act1", "start": 0.0, "end": 6.6, "crop": "360:516:410:14"},
  {"name": "act3", "start": 15.25, "end": 23.8, "crop": "360:516:240:552"}
]

Usage:
  python build_hd_mv_and_matte.py --source mv_source.mp4 --segments segments.json --out-dir ./mv_hd
"""
import argparse
import json
import subprocess
import time
import urllib.request
from pathlib import Path
import cv2
import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F
from rembg import new_session, remove


class SRVGGNetCompact(nn.Module):
    def __init__(self, num_in_ch=3, num_out_ch=3, num_feat=64, num_conv=32, upscale=4):
        super().__init__()
        self.upscale = upscale
        self.body = nn.ModuleList()
        self.body.append(nn.Conv2d(num_in_ch, num_feat, 3, 1, 1))
        self.body.append(nn.PReLU(num_parameters=num_feat))
        for _ in range(num_conv):
            self.body.append(nn.Conv2d(num_feat, num_feat, 3, 1, 1))
            self.body.append(nn.PReLU(num_parameters=num_feat))
        self.body.append(nn.Conv2d(num_feat, num_out_ch * upscale * upscale, 3, 1, 1))
        self.upsampler = nn.PixelShuffle(upscale)

    def forward(self, x):
        out = x
        for layer in self.body:
            out = layer(out)
        out = self.upsampler(out)
        return out + F.interpolate(x, scale_factor=self.upscale, mode="nearest")


def load_sr_model(cache_dir: Path, device: torch.device, denoise_strength: float = 0.25):
    w_main = cache_dir / "realesr-general-x4v3.pth"
    w_wdn = cache_dir / "realesr-general-wdn-x4v3.pth"
    if not w_main.exists():
        urllib.request.urlretrieve(
            "https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth",
            str(w_main),
        )
    if not w_wdn.exists():
        urllib.request.urlretrieve(
            "https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-wdn-x4v3.pth",
            str(w_wdn),
        )
    sd_main = torch.load(str(w_main), map_location="cpu")["params"]
    sd_wdn = torch.load(str(w_wdn), map_location="cpu")["params"]
    sd_blend = {k: (1.0 - denoise_strength) * sd_main[k] + denoise_strength * sd_wdn[k] for k in sd_main}
    model = SRVGGNetCompact().to(device)
    if device.type == "cuda":
        model = model.half()
    model.load_state_dict(sd_blend, strict=True)
    return model.eval()


def main():
    ap = argparse.ArgumentParser(description="Real-ESRGAN natural HD upscale + BiRefNet VP9 Alpha cutout.")
    ap.add_argument("--source", required=True, help="Input 1080p MP4 source video")
    ap.add_argument("--segments", required=True, help="JSON file defining MV act segments and FFmpeg crop expressions")
    ap.add_argument("--out-dir", required=True, help="Output directory for HD MP4, FG WebM, master_audio.m4a, and QA strip")
    ap.add_argument("--width", type=int, default=1344, help="Upscaled output width (default 1344 for 1080x1920 pan headroom)")
    ap.add_argument("--height", type=int, default=1920, help="Upscaled output height (default 1920)")
    ap.add_argument("--fps", type=int, default=30, help="Target FPS (default 30)")
    ap.add_argument("--denoise", type=float, default=0.25, help="Conservative denoise strength 0.0-1.0 (default 0.25 anti-wax)")
    args = ap.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    segments = json.loads(Path(args.segments).read_text(encoding="utf-8"))

    # Extract 256k master audio covering full clip
    subprocess.run(
        ["ffmpeg", "-y", "-i", args.source, "-vn", "-c:a", "aac", "-b:a", "256k", str(out_dir / "master_audio.m4a")],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    sr_model = load_sr_model(out_dir, device, denoise_strength=args.denoise)
    print(f"Loaded Real-ESRGAN general-x4v3 (dn={args.denoise}) on {device}")

    providers = ["CUDAExecutionProvider", "CPUExecutionProvider"] if device.type == "cuda" else ["CPUExecutionProvider"]
    try:
        rembg_sess = new_session("birefnet-portrait", providers=providers)
        print("Loaded rembg birefnet-portrait")
    except Exception:
        rembg_sess = new_session("isnet-general-use", providers=providers)
        print("Loaded rembg isnet-general-use (fallback)")

    qa_strips = []
    for seg in segments:
        t_start = time.time()
        name = seg["name"]
        dur = float(seg["end"]) - float(seg["start"])
        crop_expr = seg.get("crop")
        vf = f"fps={args.fps}" + (f",crop={crop_expr}" if crop_expr else "")

        raw_mp4 = out_dir / f"raw_{name}.mp4"
        subprocess.run(
            ["ffmpeg", "-y", "-ss", f"{seg['start']:.3f}", "-t", f"{dur:.3f}", "-i", args.source,
             "-vf", vf, "-an", "-c:v", "libx264", "-crf", "14", "-preset", "ultrafast", str(raw_mp4)],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )

        cap = cv2.VideoCapture(str(raw_mp4))
        frames_hd, alphas = [], []
        while True:
            ret, bgr = cap.read()
            if not ret:
                break
            rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
            dtype = torch.float16 if device.type == "cuda" else torch.float32
            inp = torch.from_numpy(rgb).permute(2, 0, 1).unsqueeze(0).to(device, dtype=dtype) / 255.0
            with torch.no_grad():
                sr = sr_model(inp).clamp(0.0, 1.0)
            sr_np = (sr.squeeze(0).permute(1, 2, 0).float().cpu().numpy() * 255.0).round().astype(np.uint8)
            hd_rgb = cv2.resize(sr_np, (args.width, args.height), interpolation=cv2.INTER_AREA)

            # Segment at half resolution for fast clean edges, then upsample & softly feather
            small = cv2.resize(hd_rgb, (args.width // 2, args.height // 2), interpolation=cv2.INTER_AREA)
            mask_small = remove(small, session=rembg_sess, only_mask=True)
            if mask_small.ndim == 3:
                mask_small = mask_small[:, :, 0]
            mask_hd = cv2.GaussianBlur(
                cv2.resize(mask_small, (args.width, args.height), interpolation=cv2.INTER_LINEAR),
                (5, 5), 1.2
            )
            frames_hd.append(hd_rgb)
            alphas.append(mask_hd)
        cap.release()

        # 3-frame temporal EMA smoothing eliminates single-frame hair/edge flicker
        n = len(alphas)
        smooth_alphas = [
            np.clip(
                0.22 * alphas[max(0, i - 1)].astype(np.float32)
                + 0.56 * alphas[i].astype(np.float32)
                + 0.22 * alphas[min(n - 1, i + 1)].astype(np.float32),
                0, 255
            ).astype(np.uint8)
            for i in range(n)
        ]

        # Encode crisp HD full-frame MP4 with subtle organic 35mm film grain
        hd_mp4 = out_dir / f"mv_{name}_hd.mp4"
        p_hd = subprocess.Popen(
            ["ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo",
             "-s", f"{args.width}x{args.height}", "-pix_fmt", "rgb24", "-r", str(args.fps), "-i", "-",
             "-vf", "eq=contrast=1.07:saturation=0.88:brightness=-0.02,noise=alls=4:allf=t+u",
             "-c:v", "libx264", "-preset", "fast", "-crf", "17", "-pix_fmt", "yuv420p", str(hd_mp4)],
            stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        for fr in frames_hd:
            p_hd.stdin.write(fr.tobytes())
        p_hd.stdin.close()
        p_hd.wait()
        assert p_hd.returncode == 0

        # Encode transparent foreground VP9 Alpha WebM for Remotion <OffthreadVideo transparent />
        fg_webm = out_dir / f"mv_{name}_fg.webm"
        p_fg = subprocess.Popen(
            ["ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo",
             "-s", f"{args.width}x{args.height}", "-pix_fmt", "rgba", "-r", str(args.fps), "-i", "-",
             "-vf", "eq=contrast=1.07:saturation=0.88:brightness=-0.02",
             "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-crf", "26", "-b:v", "0",
             "-speed", "4", "-row-mt", "1", "-threads", "8", str(fg_webm)],
            stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        for fr, al in zip(frames_hd, smooth_alphas):
            p_fg.stdin.write(np.dstack([fr, al]).tobytes())
        p_fg.stdin.close()
        p_fg.wait()
        assert p_fg.returncode == 0

        # Build Before | Real-ESRGAN HD | Red-BG Cutout QA strip
        mid = n // 2
        cap2 = cv2.VideoCapture(str(raw_mp4))
        cap2.set(cv2.CAP_PROP_POS_FRAMES, mid)
        _, raw_mid = cap2.read()
        cap2.release()
        raw_up = cv2.resize(cv2.cvtColor(raw_mid, cv2.COLOR_BGR2RGB), (448, 640), interpolation=cv2.INTER_CUBIC)
        hd_s = cv2.resize(frames_hd[mid], (448, 640), interpolation=cv2.INTER_AREA)
        al_f = cv2.resize(smooth_alphas[mid], (448, 640), interpolation=cv2.INTER_AREA).astype(np.float32) / 255.0
        bg_red = np.full_like(hd_s, [170, 28, 34])
        cut_vis = (hd_s.astype(np.float32) * al_f[:, :, None] + bg_red.astype(np.float32) * (1.0 - al_f[:, :, None])).astype(np.uint8)
        qa_strips.append(cv2.cvtColor(np.hstack([raw_up, hd_s, cut_vis]), cv2.COLOR_RGB2BGR))
        print(f"DONE {name}: {n} frames in {time.time() - t_start:.1f}s")

    if qa_strips:
        cv2.imwrite(str(out_dir / "hd_and_matte_qa.jpg"), np.vstack(qa_strips), [int(cv2.IMWRITE_JPEG_QUALITY), 88])
    print("ALL_HD_AND_MATTE_READY!")


if __name__ == "__main__":
    main()
