#!/usr/bin/env python3
"""
Extract an exact subpixel marching-squares vector contour and 100% full-canvas Voronoi
gradient texture from ANY transparent RGBA brand logo PNG for Blender 3.6+ Cycles 3D sculpting.

Usage:
  python prep_logo_3d.py --logo path/to/logo.png --out-dir ./logo_3d_prep
"""
import argparse
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

MS_TABLE = {
    0: [], 15: [],
    1: [(3, 2)], 14: [(2, 3)],
    2: [(2, 1)], 13: [(1, 2)],
    3: [(3, 1)], 12: [(1, 3)],
    4: [(1, 0)], 11: [(0, 1)],
    5: [(3, 0), (1, 2)], 10: [(0, 1), (2, 3)],
    6: [(2, 0)], 9: [(0, 2)],
    7: [(3, 0)], 8: [(0, 3)],
}


def main():
    ap = argparse.ArgumentParser(description="Extract smooth 3D contour + full-canvas Voronoi color map from RGBA logo PNG.")
    ap.add_argument("--logo", required=True, help="Transparent RGBA PNG logo path")
    ap.add_argument("--out-dir", required=True, help="Directory for contour.json, grad_tex.png, and contour_check.png")
    ap.add_argument("--points", type=int, default=220, help="Uniform spline point count (default 220)")
    args = ap.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    im = Image.open(args.logo).convert("RGBA")
    W, H = im.size
    arr = np.array(im, dtype=np.float32)
    alpha = arr[:, :, 3] / 255.0
    rgb = arr[:, :, :3]
    level = 0.5

    def interp(v0, v1):
        d = v1 - v0
        return 0.5 if abs(d) < 1e-6 else float(np.clip((level - v0) / d, 0.0, 1.0))

    def edge_pt(x, y, e, tl, tr, br, bl):
        if e == 0:
            return (x + interp(tl, tr), float(y))
        if e == 1:
            return (float(x + 1), y + interp(tr, br))
        if e == 2:
            return (x + interp(bl, br), float(y + 1))
        return (float(x), y + interp(tl, bl))

    segments = []
    for y in range(H - 1):
        row0, row1 = alpha[y], alpha[y + 1]
        for x in range(W - 1):
            tl, tr, br, bl = row0[x], row0[x + 1], row1[x + 1], row1[x]
            code = ((1 if tl >= level else 0) << 3) | ((1 if tr >= level else 0) << 2) | ((1 if br >= level else 0) << 1) | (1 if bl >= level else 0)
            if code in (0, 15):
                continue
            for e0, e1 in MS_TABLE[code]:
                segments.append((edge_pt(x, y, e0, tl, tr, br, bl), edge_pt(x, y, e1, tl, tr, br, bl)))

    def key(pt):
        return (round(pt[0] * 1000), round(pt[1] * 1000))

    adj = {}
    for p0, p1 in segments:
        k0, k1 = key(p0), key(p1)
        adj.setdefault(k0, []).append((k1, p1))
        adj.setdefault(k1, []).append((k0, p0))

    visited, loops = set(), []
    for start_k in list(adj.keys()):
        if start_k in visited:
            continue
        loop, cur, prev = [], start_k, None
        while True:
            visited.add(cur)
            nxt = None
            for nk, np_pt in adj[cur]:
                if nk != prev and (nk not in visited or (nk == start_k and len(loop) > 10)):
                    nxt = (nk, np_pt)
                    break
            if nxt is None:
                break
            loop.append(nxt[1])
            prev, cur = cur, nxt[0]
            if cur == start_k:
                break
        if len(loop) > 20:
            loops.append(loop)

    pts = np.array(max(loops, key=len), dtype=np.float64)
    diffs = np.diff(np.vstack([pts, pts[0]]), axis=0)
    cum = np.concatenate([[0.0], np.cumsum(np.hypot(diffs[:, 0], diffs[:, 1]))])
    sample_d = np.linspace(0, cum[-1], args.points, endpoint=False)
    smooth_pts = np.column_stack([
        np.interp(sample_d, cum, np.append(pts[:, 0], pts[0, 0])),
        np.interp(sample_d, cum, np.append(pts[:, 1], pts[0, 1])),
    ])
    for _ in range(4):
        smooth_pts = 0.25 * np.roll(smooth_pts, -1, axis=0) + 0.5 * smooth_pts + 0.25 * np.roll(smooth_pts, 1, axis=0)

    bx = (smooth_pts[:, 0] - W / 2.0) / (W / 2.0)
    by = (H / 2.0 - smooth_pts[:, 1]) / (H / 2.0)
    area = 0.5 * np.sum(bx * np.roll(by, -1) - np.roll(bx, -1) * by)
    if area < 0:
        bx, by, smooth_pts = bx[::-1], by[::-1], smooth_pts[::-1]

    # Full-canvas Voronoi nearest-pixel gradient fill (eliminates dark/white edge seams on curved 3D bevels!)
    valid = alpha > 0.78
    ys, xs = np.where(valid)
    ys_s, xs_s = ys[::4], xs[::4]
    cols_s = rgb[ys_s, xs_s]
    step = 2
    gy, gx = np.mgrid[0:H:step, 0:W:step]
    filled_small = np.zeros((gy.shape[0], gy.shape[1], 3), dtype=np.float32)
    for r in range(gy.shape[0]):
        dy = gy[r, :, None] - ys_s[None, :]
        dx = gx[r, :, None] - xs_s[None, :]
        filled_small[r] = cols_s[np.argmin(dx * dx + dy * dy, axis=1)]
    filled = np.array(Image.fromarray(np.clip(filled_small, 0, 255).astype(np.uint8)).resize((W, H), Image.Resampling.BILINEAR), dtype=np.float32)
    out_rgb = np.where(valid[:, :, None], rgb, filled)
    tex_im = Image.fromarray(np.clip(out_rgb, 0, 255).astype(np.uint8), mode="RGB").resize((1080, 1080), Image.Resampling.LANCZOS)
    tex_im.save(out_dir / "logo_grad_tex.png")

    bbox = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
    contour_data = {
        "width": W,
        "height": H,
        "bbox": bbox,
        "points": [{"x": float(bx[i]), "y": float(by[i])} for i in range(len(bx))],
    }
    (out_dir / "logo_contour.json").write_text(json.dumps(contour_data), encoding="utf-8")

    dbg = im.convert("RGB").copy()
    poly = [(float(p[0]), float(p[1])) for p in smooth_pts]
    ImageDraw.Draw(dbg).line(poly + [poly[0]], fill=(0, 255, 180), width=3)
    dbg.save(out_dir / "contour_check.png")
    print(f"OK: {len(bx)} contour points, bbox={bbox} -> {out_dir}")


if __name__ == "__main__":
    main()
