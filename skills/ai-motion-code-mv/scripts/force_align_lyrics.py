#!/usr/bin/env python3
"""
Word-level forced alignment against a ground-truth Lyric.txt file using stable-ts (PyTorch Whisper).
Avoids ctranslate2/faster-whisper CUDA 12/13 mismatch on Google Colab & eliminates lyric hallucinations.

Usage:
  python force_align_lyrics.py --audio mv_source.mp4 --lyrics Lyric.txt --out forced_lyrics.json --model turbo
"""
import argparse
import json
from pathlib import Path
import torch
import stable_whisper


def main():
    ap = argparse.ArgumentParser(description="Forced-align official Lyric.txt to song audio.")
    ap.add_argument("--audio", required=True, help="Path to source audio/video file (mp4/wav/m4a)")
    ap.add_argument("--lyrics", required=True, help="Path to ground-truth Lyric.txt file")
    ap.add_argument("--out", default="forced_lyrics.json", help="Output JSON path")
    ap.add_argument("--model", default="turbo", help="Whisper model name (turbo, medium, large-v3)")
    ap.add_argument("--language", default="en", help="Language code (en, id, ja, ko, etc.)")
    args = ap.parse_args()

    lyric_text = Path(args.lyrics).read_text(encoding="utf-8").strip()
    device = "cuda" if torch.cuda.is_available() else "cpu"
    print(f"Loading stable-ts Whisper '{args.model}' on {device}...")
    model = stable_whisper.load_model(args.model, device=device)

    aligned = model.align(args.audio, lyric_text, language=args.language)
    out_lines = []
    print("=== FORCED ALIGNED LYRICS ===")
    for seg in aligned.segments:
        words = [
            {"word": w.word.strip(), "start": round(float(w.start), 3), "end": round(float(w.end), 3)}
            for w in seg.words
        ]
        print(f"  [{seg.start:6.2f} -> {seg.end:6.2f}] {seg.text.strip()}")
        out_lines.append(
            {
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": seg.text.strip(),
                "words": words,
            }
        )

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(out_lines, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {len(out_lines)} aligned segments -> {out_path}")


if __name__ == "__main__":
    main()
