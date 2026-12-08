#!/usr/bin/env python3
"""
Blender 3.6+ Cycles PBR 3D Stacked Brand Outro Sculptor:
  [ABOVE] Sculpted optical-glass 3D Logo (exact silhouette & official multi-color gradient)
  [BELOW] Architectural brushed satin-platinum 3D Brand Text (non-variable TTF, zero rainbow slop)

Renders 3 raytraced studio light-sweep RGBA passes (passA, passB, passC) for smooth
metallic reflection gliding in Remotion.

Usage:
  blender --background --python build_blender_outro.py -- \
    --contour ./logo_3d_prep/logo_contour.json \
    --grad-tex ./logo_3d_prep/logo_grad_tex.png \
    --brand-text "AI Motion" \
    --font "/path/to/BoldFont.ttf" \
    --out-dir ./public/my_mv/3d
"""
import argparse
import bpy
import json
import math
import os
import sys
from mathutils import Vector


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--contour", required=True)
    ap.add_argument("--grad-tex", required=True)
    ap.add_argument("--brand-text", default="AI Motion")
    ap.add_argument("--font", default="")
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--samples", type=int, default=52)
    ap.add_argument("--size", type=int, default=1080)
    ap.add_argument("--prefix", default="antigravity_outro")
    return ap.parse_args(argv)


def main():
    args = parse_args()
    os.makedirs(args.out_dir, exist_ok=True)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = args.samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.015
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 8
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.resolution_x = args.size
    scene.render.resolution_y = args.size
    scene.view_settings.view_transform = "Filmic"
    scene.view_settings.look = "Medium High Contrast"
    scene.view_settings.exposure = 0.25

    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    wn, wl = world.node_tree.nodes, world.node_tree.links
    wn.clear()
    w_out = wn.new("ShaderNodeOutputWorld")
    w_bg = wn.new("ShaderNodeBackground")
    w_bg.inputs["Color"].default_value = (0.045, 0.052, 0.075, 1.0)
    w_bg.inputs["Strength"].default_value = 0.65
    wl.new(w_bg.outputs["Background"], w_out.inputs["Surface"])

    # 1. Sculpted 3D Logo (ABOVE)
    with open(args.contour, "r", encoding="utf-8") as f:
        cdata = json.load(f)
    pts = cdata["points"]

    curve_data = bpy.data.curves.new("LogoCurve", type="CURVE")
    curve_data.dimensions = "2D"
    curve_data.fill_mode = "BOTH"
    curve_data.extrude = 0.115
    curve_data.bevel_depth = 0.078
    curve_data.bevel_resolution = 18
    spline = curve_data.splines.new("POLY")
    spline.points.add(len(pts) - 1)
    for i, p in enumerate(pts):
        spline.points[i].co = (p["x"] * 1.15, p["y"] * 1.15, 0.0, 1.0)
    spline.use_cyclic_u = True

    logo_obj = bpy.data.objects.new("BrandLogo3D", curve_data)
    scene.collection.objects.link(logo_obj)
    logo_obj.rotation_euler = (math.radians(90), 0.0, 0.0)
    logo_obj.location = (0.0, 0.0, 0.52)
    bpy.context.view_layer.objects.active = logo_obj
    logo_obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    logo_obj.select_set(False)

    mesh = logo_obj.data
    for poly in mesh.polygons:
        poly.use_smooth = True
    # Remove curve-perimeter UV so Generated coordinates project front-to-back seamlessly!
    while len(mesh.uv_layers) > 0:
        mesh.uv_layers.remove(mesh.uv_layers[0])

    # Auto-compute Generated UV Mapping from bbox if provided
    W_img, H_img = float(cdata.get("width", 540)), float(cdata.get("height", 540))
    bx0, by0, bx1, by1 = cdata.get("bbox", [67, 84, 470, 455])
    u0 = max(0.0, (bx0 / W_img) - 0.02)
    u_span = min(1.0, ((bx1 - bx0) / W_img) + 0.06)
    v0 = min(0.5, ((H_img - by1) / H_img) + 0.08)
    v_span = min(1.0, ((by1 - by0) / H_img) + 0.10)

    mat_logo = bpy.data.materials.new("OpticalGlassGradient")
    mat_logo.use_nodes = True
    nt = mat_logo.node_tree
    ns, ls = nt.nodes, nt.links
    ns.clear()
    n_out = ns.new("ShaderNodeOutputMaterial")
    n_bsdf = ns.new("ShaderNodeBsdfPrincipled")
    n_tex = ns.new("ShaderNodeTexImage")
    n_tex.image = bpy.data.images.load(args.grad_tex)
    n_tex.extension = "EXTEND"
    n_tc = ns.new("ShaderNodeTexCoord")
    n_map = ns.new("ShaderNodeMapping")
    n_map.inputs["Location"].default_value = (u0, v0, 0.0)
    n_map.inputs["Scale"].default_value = (u_span, v_span, 1.0)
    n_hsv = ns.new("ShaderNodeHueSaturation")
    n_hsv.inputs["Saturation"].default_value = 1.16
    n_hsv.inputs["Value"].default_value = 1.05
    n_lw = ns.new("ShaderNodeLayerWeight")
    n_lw.inputs["Blend"].default_value = 0.22
    n_mix = ns.new("ShaderNodeMix")
    n_mix.data_type = "RGBA"
    n_mix.inputs[7].default_value = (1.0, 1.0, 1.0, 1.0)

    n_bsdf.inputs["Metallic"].default_value = 0.14
    n_bsdf.inputs["Roughness"].default_value = 0.15
    n_bsdf.inputs["Specular"].default_value = 0.85
    n_bsdf.inputs["Clearcoat"].default_value = 1.0
    n_bsdf.inputs["Clearcoat Roughness"].default_value = 0.025
    n_bsdf.inputs["Subsurface"].default_value = 0.08
    n_bsdf.inputs["Emission Strength"].default_value = 0.28

    ls.new(n_tc.outputs["Generated"], n_map.inputs["Vector"])
    ls.new(n_map.outputs["Vector"], n_tex.inputs["Vector"])
    ls.new(n_tex.outputs["Color"], n_hsv.inputs["Color"])
    ls.new(n_hsv.outputs["Color"], n_bsdf.inputs["Base Color"])
    ls.new(n_hsv.outputs["Color"], n_bsdf.inputs["Subsurface Color"])
    ls.new(n_hsv.outputs["Color"], n_mix.inputs[6])
    ls.new(n_lw.outputs["Facing"], n_mix.inputs[0])
    ls.new(n_mix.outputs[2], n_bsdf.inputs["Emission"])
    ls.new(n_bsdf.outputs["BSDF"], n_out.inputs["Surface"])
    logo_obj.data.materials.append(mat_logo)

    # 2. Architectural Satin-Platinum 3D Brand Text (BELOW)
    txt_curve = bpy.data.curves.new("BrandTextCurve", type="FONT")
    txt_curve.body = args.brand_text
    if args.font and os.path.exists(args.font):
        txt_curve.font = bpy.data.fonts.load(args.font)
    txt_curve.size = 0.50
    txt_curve.space_character = 1.08
    txt_curve.align_x = "CENTER"
    txt_curve.align_y = "CENTER"
    txt_curve.extrude = 0.032
    txt_curve.bevel_depth = 0.009
    txt_curve.bevel_resolution = 8

    txt_obj = bpy.data.objects.new("BrandText3D", txt_curve)
    scene.collection.objects.link(txt_obj)
    txt_obj.rotation_euler = (math.radians(90), 0.0, 0.0)
    txt_obj.location = (0.0, 0.0, -0.82)
    bpy.context.view_layer.objects.active = txt_obj
    txt_obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    txt_obj.select_set(False)
    for poly in txt_obj.data.polygons:
        poly.use_smooth = True
    es = txt_obj.modifiers.new("EdgeSplit", type="EDGE_SPLIT")
    es.split_angle = math.radians(34)

    mat_txt = bpy.data.materials.new("SatinPlatinum")
    mat_txt.use_nodes = True
    tns, tls = mat_txt.node_tree.nodes, mat_txt.node_tree.links
    tns.clear()
    t_out = tns.new("ShaderNodeOutputMaterial")
    t_bsdf = tns.new("ShaderNodeBsdfPrincipled")
    t_bsdf.inputs["Base Color"].default_value = (0.90, 0.92, 0.96, 1.0)
    t_bsdf.inputs["Metallic"].default_value = 0.86
    t_bsdf.inputs["Roughness"].default_value = 0.22
    t_bsdf.inputs["Clearcoat"].default_value = 0.55
    t_bsdf.inputs["Emission"].default_value = (0.88, 0.91, 0.98, 1.0)
    t_bsdf.inputs["Emission Strength"].default_value = 0.08
    tls.new(t_bsdf.outputs["BSDF"], t_out.inputs["Surface"])
    txt_obj.data.materials.append(mat_txt)

    # 3. Studio Camera & 3-Point Softbox Sweep Rig
    bpy.context.view_layer.update()
    corners = [o.matrix_world @ Vector(c) for o in (logo_obj, txt_obj) for c in o.bound_box]
    cx = 0.5 * (min(v.x for v in corners) + max(v.x for v in corners))
    cz = 0.5 * (min(v.z for v in corners) + max(v.z for v in corners))

    target = bpy.data.objects.new("CamTarget", None)
    target.location = (cx, 0.0, cz)
    scene.collection.objects.link(target)

    cam_data = bpy.data.cameras.new("StudioCam")
    cam_data.lens = 85.0
    cam_obj = bpy.data.objects.new("StudioCam", cam_data)
    scene.collection.objects.link(cam_obj)
    tr = cam_obj.constraints.new(type="TRACK_TO")
    tr.target = target
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"
    scene.camera = cam_obj

    def area_light(name, loc, energy, sx, sy, col=(1, 1, 1)):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.shape, ld.size, ld.size_y, ld.energy, ld.color = "RECTANGLE", sx, sy, energy, col
        lo = bpy.data.objects.new(name, ld)
        scene.collection.objects.link(lo)
        lo.location = loc
        c = lo.constraints.new(type="TRACK_TO")
        c.target, c.track_axis, c.up_axis = target, "TRACK_NEGATIVE_Z", "UP_Y"
        return lo

    area_light("TopRim", (cx, -1.6, 4.4), 190.0, 4.5, 1.4, (0.96, 0.98, 1.0))
    area_light("BackLeft", (-3.8, 1.8, 2.2), 140.0, 2.6, 2.8, (0.72, 0.88, 1.0))
    area_light("BackRight", (3.8, 1.6, 1.6), 120.0, 2.4, 2.4, (1.0, 0.90, 0.80))
    area_light("SoftFill", (cx, -5.8, cz - 0.6), 42.0, 5.2, 3.2, (0.94, 0.96, 1.0))
    key = area_light("SweepKey", (-3.4, -4.4, 2.2), 210.0, 2.2, 3.8, (1.0, 0.99, 0.98))

    passes = [
        (f"{args.prefix}_passA.png", (-3.4, -4.4, 2.2), (cx - 0.55, -7.2, cz + 0.14)),
        (f"{args.prefix}_passB.png", (0.2, -4.6, 2.6), (cx, -7.1, cz + 0.08)),
        (f"{args.prefix}_passC.png", (3.5, -4.3, 1.9), (cx + 0.55, -7.2, cz + 0.04)),
    ]
    for fname, kloc, cloc in passes:
        key.location, cam_obj.location = kloc, cloc
        bpy.context.view_layer.update()
        out_path = os.path.join(args.out_dir, fname)
        scene.render.filepath = out_path
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED {fname}")


if __name__ == "__main__":
    main()
