#!/usr/bin/env python3
"""
Synthesize tactile mechanical keyboard switches, IDE autocomplete/error micro-SFX,
organic film-burn whoosh, and deep dark-glass outro sub-resolve WAV assets (pure NumPy).

Usage:
  python gen_tactile_sfx.py --out-dir ./public/my_mv/sfx
"""
import argparse
import wave
from pathlib import Path
import numpy as np

SR = 48000


def write_wav(path: Path, mono_f32: np.ndarray):
    peak = float(np.max(np.abs(mono_f32))) or 1.0
    norm = np.clip(mono_f32 / max(peak, 1.0), -0.98, 0.98)
    pcm = (norm * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def main():
    ap = argparse.ArgumentParser(description="Synthesize tactile mechanical keyboard and cinema SFX WAVs.")
    ap.add_argument("--out-dir", required=True, help="Output folder for generated .wav SFX files")
    args = ap.parse_args()

    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(42)

    # 5 organic mechanical key thock variations
    for i, base_f in enumerate([165.0, 178.0, 152.0, 186.0, 171.0], start=1):
        t = np.linspace(0, 0.065, int(SR * 0.065), endpoint=False)
        body = np.sin(2 * np.pi * (base_f * np.exp(-t * 28.0)) * t) * np.exp(-t * 62.0)
        click = rng.normal(0, 1, len(t)) * np.exp(-t * 220.0) * 0.45
        write_wav(out / f"key_thock_{i}.wav", 0.72 * body + click)

    # Deeper mechanical Enter/Return switch
    t = np.linspace(0, 0.11, int(SR * 0.11), endpoint=False)
    ent = np.sin(2 * np.pi * (128.0 * np.exp(-t * 18.0)) * t) * np.exp(-t * 36.0) + rng.normal(0, 1, len(t)) * np.exp(-t * 180.0) * 0.35
    write_wav(out / "key_enter.wav", ent)

    # Crisp glass IDE autocomplete chime
    t = np.linspace(0, 0.18, int(SR * 0.18), endpoint=False)
    auto = (np.sin(2 * np.pi * 880 * t) * 0.45 + np.sin(2 * np.pi * 1318.5 * t) * 0.35) * np.exp(-t * 24.0)
    write_wav(out / "ide_autocomplete.wav", auto)

    # Subtle muted IDE error pulse
    t = np.linspace(0, 0.22, int(SR * 0.22), endpoint=False)
    err = (np.sin(2 * np.pi * 240 * t) * 0.55 + np.sin(2 * np.pi * 185 * t) * 0.45) * np.exp(-t * 16.0)
    write_wav(out / "ide_error.wav", err)

    # Organic analog film-burn transition whoosh
    t = np.linspace(0, 0.75, int(SR * 0.75), endpoint=False)
    env = np.sin(np.pi * (t / 0.75)) ** 1.6
    noise = np.convolve(rng.normal(0, 1, len(t)), np.ones(18) / 18.0, mode="same")
    sub = np.sin(2 * np.pi * (65.0 + 70.0 * np.sin(np.pi * t / 0.75)) * t) * 0.45
    write_wav(out / "film_burn_whoosh.wav", (noise * 0.65 + sub) * env)

    # Deep dark-glass studio sub-resolve swell for 3D outro
    t = np.linspace(0, 4.2, int(SR * 4.2), endpoint=False)
    env = (1.0 - np.exp(-t * 2.2)) * np.exp(-t * 0.65)
    swell = (
        0.55 * np.sin(2 * np.pi * 55.0 * t)
        + 0.30 * np.sin(2 * np.pi * 110.0 * t)
        + 0.18 * np.sin(2 * np.pi * 164.8 * t) * np.exp(-t * 0.35)
        + 0.12 * np.sin(2 * np.pi * 329.6 * t) * np.exp(-t * 0.55)
    ) * env
    write_wav(out / "outro_sub_resolve.wav", swell)
    print(f"Generated 10 tactile WAV SFX files in {out}")


if __name__ == "__main__":
    main()
