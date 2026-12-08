#!/usr/bin/env python3
"""
Helper to package a slim Remotion bundle (<4 MB split archives excluding *.map and large HD videos)
for fast, timeout-free upload to Google Colab Pro cloud rendering.

Usage:
  python colab_render_helper.py --bundle-dir ./out/qa/bundle --slug bleachers_code_mv --out-dir ./colab_pkg
"""
import argparse
import os
import tarfile
from pathlib import Path


def main():
    ap = argparse.ArgumentParser(description="Split Remotion bundle into lightweight <4MB archives for Colab upload.")
    ap.add_argument("--bundle-dir", required=True, help="Path to built Remotion bundle directory")
    ap.add_argument("--slug", required=True, help="Asset subfolder name inside public/ (e.g. bleachers_code_mv)")
    ap.add_argument("--out-dir", required=True, help="Output directory for mini_code.tar.gz and mini_3d.tar.gz")
    args = ap.parse_args()

    bundle_dir = Path(args.bundle_dir)
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    tar_code = out_dir / "mini_code.tar.gz"
    tar_3d = out_dir / "mini_3d.tar.gz"

    with tarfile.open(tar_code, "w:gz") as tc, tarfile.open(tar_3d, "w:gz") as t3:
        for root, dirs, files in os.walk(bundle_dir):
            rel_root = Path(root).relative_to(bundle_dir)
            parts = rel_root.parts
            if parts and parts[0] == "public":
                if len(parts) == 1:
                    dirs[:] = [d for d in dirs if d == args.slug]
                    files = []
                elif len(parts) == 2 and parts[1] == args.slug:
                    # Keep ONLY lightweight 3d/ and sfx/; heavy hd/ videos live directly on Colab!
                    dirs[:] = [d for d in dirs if d in ("3d", "sfx")]
                    files = []
                elif len(parts) >= 3 and parts[1] == args.slug and parts[2] in ("3d", "sfx"):
                    pass
                else:
                    dirs[:] = []
                    continue

            for fname in files:
                if fname.endswith(".map"):
                    continue
                full_path = Path(root) / fname
                arcname = (rel_root / fname).as_posix()
                if len(parts) >= 3 and parts[2] == "3d":
                    t3.add(full_path, arcname=arcname)
                else:
                    tc.add(full_path, arcname=arcname)

    print(f"mini_code.tar.gz = {tar_code.stat().st_size / 1e6:.2f} MB")
    print(f"mini_3d.tar.gz   = {tar_3d.stat().st_size / 1e6:.2f} MB")
    print("Remember on Colab: write stub bundle.js.map -> {\"version\":3,\"sources\":[],\"names\":[],\"mappings\":\"\"}")


if __name__ == "__main__":
    main()
