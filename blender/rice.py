"""Rice: a soft dome covered with individual grains."""
import math
import random

import bmesh
from mathutils import Vector, noise

import lib
import tray

RADII = Vector((0.9, 0.48, 0.34))
GRAINS = 260


def build_rice():
    random.seed(7)
    mats = [lib.material("rice", "F7F1DF", 0.85), lib.material("rice_grain", "FFFBEF", 0.7)]
    bm = bmesh.new()
    dome = lib.sphere(bm, 0, (0, 0, 0), (1, 1, 1), sub=4)
    for vert in dome:
        bump = 1 + 0.07 * noise.noise(vert.co * 3.1)
        co = vert.co * bump
        co.z = co.z if co.z > 0 else co.z * 0.12
        vert.co = Vector((co.x * RADII.x, co.y * RADII.y, co.z * RADII.z))
    golden = math.pi * (3 - math.sqrt(5))
    for i in range(GRAINS):
        z = 0.08 + 0.92 * (i + 0.5) / GRAINS
        r = math.sqrt(1 - z * z)
        unit = Vector((r * math.cos(i * golden), r * math.sin(i * golden), z))
        bump = 1 + 0.07 * noise.noise(unit * 3.1)
        point = Vector((unit.x * RADII.x, unit.y * RADII.y, unit.z * RADII.z)) * bump
        normal = Vector((unit.x / RADII.x, unit.y / RADII.y, unit.z / RADII.z)).normalized()
        spin = normal.to_track_quat("Z", "Y").to_matrix().to_euler()
        spin.rotate_axis("Z", random.uniform(0, math.pi))
        lib.sphere(bm, 1, point, (0.06, 0.027, 0.022), rot=spin)
    cx, cy = tray.centre("rice")
    obj = lib.finish("food_rice", bm, mats, angle=70)
    obj.location = (cx, cy, tray.FLOOR + obj.dimensions.z / 2 - 0.005)
    return obj
