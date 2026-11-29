"""Stainless tray with five compartments, plus its separate lid."""
import bmesh
from mathutils.geometry import tessellate_polygon

import lib

WIDTH, DEPTH, RIM = 4.4, 3.0, 0.5
FLOOR = 0.1
# id: (x0, x1, y0, y1) of each compartment opening
COMPARTMENTS = {
    "protein": (-2.0, -0.747, 0.14, 1.3),
    "plant": (-0.627, 0.627, 0.14, 1.3),
    "fruit": (0.747, 2.0, 0.14, 1.3),
    "rice": (-2.0, 0.36, -1.3, 0.02),
    "veg": (0.48, 2.0, -1.3, 0.02),
}


def centre(key):
    x0, x1, y0, y1 = COMPARTMENTS[key]
    return (x0 + x1) / 2, (y0 + y1) / 2


def _loft(bm, cx, cy, width, depth, radius, profile):
    rings = [lib.ring(bm, cx, cy, width - 2 * i, depth - 2 * i, radius - i, z) for i, z in profile]
    for a, b in zip(rings, rings[1:]):
        lib.bridge(bm, a, b)
    return rings


def build_tray(steel):
    bm = bmesh.new()
    outer = _loft(bm, 0, 0, WIDTH, DEPTH, 0.38, [
        (0.045, RIM), (0.012, 0.488), (0.0, 0.46), (0.012, 0.425),
        (0.06, 0.405), (0.13, 0.08), (0.17, 0.02), (0.23, 0.0)])
    bm.faces.new(outer[-1])
    holes = []
    for key, (x0, x1, y0, y1) in COMPARTMENTS.items():
        cx, cy = centre(key)
        rings = _loft(bm, cx, cy, x1 - x0, y1 - y0, 0.22, [
            (-0.035, RIM), (-0.008, 0.49), (0.012, 0.465), (0.065, 0.2),
            (0.095, 0.13), (0.125, 0.108), (0.17, FLOOR)])
        bm.faces.new(rings[-1])
        holes.append(rings[0])
    loops = [outer[0]] + holes
    flat = [v for loop in loops for v in loop]
    for tri in tessellate_polygon([[v.co for v in loop] for loop in loops]):
        bm.faces.new([flat[i] for i in tri])
    return lib.finish("tray_body", bm, [steel], location=(0, 0, 0))


def build_lid(steel):
    bm = bmesh.new()
    w, d = WIDTH + 0.08, DEPTH + 0.08
    top = _loft(bm, 0, 0, w, d, 0.42, [
        (0.2, 0.09), (0.07, 0.06), (0.045, 0.005), (0.015, 0.0), (0.0, 0.02),
        (0.0, 0.075), (0.035, 0.11), (0.15, 0.135), (0.27, 0.15), (0.31, 0.19),
        (0.36, 0.21), (0.52, 0.215), (0.56, 0.195), (0.62, 0.195), (0.66, 0.225), (0.665, 0.226),
        (0.72, 0.226)])
    bm.faces.new(top[0])
    bm.faces.new(top[-1])
    lid = lib.finish("tray_lid", bm, [steel], location=(0, 0, 0))
    lid.location.z = RIM
    return lid
