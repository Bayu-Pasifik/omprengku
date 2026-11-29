"""Background props: window, jar shelves, potted plants and hanging lamps."""
import math
import random

import lib
import shapes
from props_room import WALL_Y

FRONT = WALL_Y - 0.05


def window():
    mats = [lib.material("window_frame", "FFFFFF", 0.5), lib.material("window_sky", "BDE8FF", 0.9),
            lib.material("window_cloud", "FFFFFF", 0.9), lib.material("window_hill", "A6DCA0", 0.9),
            lib.material("curtain", "F6B93B", 0.9)]

    def build(bm):
        x, z = -4.1, 2.35
        lib.box(bm, 1, (x, FRONT - 0.02, z), (3.2, 0.06, 2.4), bevel=0)
        for dx, dz, w in ((-0.7, 0.55, 0.45), (-0.35, 0.65, 0.35), (0.8, 0.35, 0.4)):
            lib.sphere(bm, 2, (x + dx, FRONT - 0.07, z + dz), (w, 0.03, w * 0.5), sub=2)
        for dx, w, h in ((-0.75, 1.0, 0.55), (0.65, 1.1, 0.75)):
            lib.sphere(bm, 3, (x + dx, FRONT - 0.08, z - 1.15), (w, 0.04, h), sub=3)
        for dz in (-1.25, 0, 1.25):
            lib.box(bm, 0, (x, FRONT - 0.12, z + dz), (3.5, 0.16, 0.12))
        for dx in (-1.65, 0, 1.65):
            lib.box(bm, 0, (x + dx, FRONT - 0.12, z), (0.12, 0.16, 2.6))
        for side in (-1, 1):
            for fold in range(3):
                lib.cylinder(bm, 4, (x + side * (1.75 + fold * 0.17), FRONT - 0.2, z + 0.05),
                             0.13, 2.7, sides=10, top=0.07)

    return shapes.piece("prop_bg_window", mats, build)


def shelf():
    random.seed(3)
    mats = [lib.material("shelf_wood", "D99A62", 0.6), lib.material("jar_lid", "E4572E", 0.5),
            lib.material("jar_sun", "F6C453", 0.35), lib.material("jar_tomato", "EE7B52", 0.35),
            lib.material("jar_leaf", "8CCB7C", 0.35), lib.material("jar_berry", "D4749B", 0.35),
            lib.material("plate", "FFFFFF", 0.3)]

    def build(bm):
        for level, z in enumerate((1.7, 3.25)):
            lib.box(bm, 0, (3.9, FRONT - 0.35, z), (3.8, 0.7, 0.14))
            x = 2.35
            for n in range(5):
                if level == 1 and n > 2:
                    break
                r = random.uniform(0.22, 0.29)
                h = random.uniform(0.55, 0.95)
                x += r
                shapes.lathe(bm, 2 + (n + level) % 4, [(r * 0.8, 0), (r, 0.07), (r, h - 0.12),
                             (r * 0.7, h)], lib.transform((x, FRONT - 0.35, z + 0.07)), 14)
                lib.cylinder(bm, 1, (x, FRONT - 0.35, z + h + 0.13), r * 0.74, 0.13, sides=14)
                x += r + 0.16
        for n in range(3):
            lib.cylinder(bm, 6, (4.65 + n * 0.32, FRONT - 0.3, 3.83), 0.5, 0.07,
                         (math.radians(90), 0, math.radians(72)), 20)

    return shapes.piece("prop_bg_shelf_jars", mats, build)


def plant(name, location, seed, size=1.0):
    random.seed(seed)
    mats = [lib.material("pot", "E87A4E", 0.8), lib.material("leaf_green", "4C9F5E", 0.7, 0, True),
            lib.material("leaf_light", "7CC47A", 0.7, 0, True)]
    x, y, z = location

    def build(bm):
        shapes.lathe(bm, 0, [(0.34, 0), (0.5, 0.7), (0.57, 0.72), (0.57, 0.85), (0.5, 0.86)],
                     lib.transform((x, y, z), scale=(size,) * 3), 16)
        for n in range(22):
            turn = n * 2.4
            tilt = -random.uniform(0.35, 1.35)
            base = (x + 0.15 * math.cos(turn), y + 0.15 * math.sin(turn), z + 0.82 * size)
            shapes.leaf(bm, 1 + n % 2, lib.transform(base, (0, tilt, turn)),
                        random.uniform(0.7, 1.25) * size, 0.42 * size, rows=4)

    return shapes.piece(name, mats, build, angle=60)


def lamp(name, x, color):
    mats = [lib.material("lamp_" + color, color, 0.4), lib.material("lamp_cord", "8A7F78", 0.7),
            lib.material("lamp_bulb", "FFF3C4", 0.2)]

    def build(bm):
        base = lib.transform((x, 3.7, 3.45))
        shapes.lathe(bm, 0, [(0.62, 0), (0.55, 0.22), (0.32, 0.44), (0.1, 0.52)], base, 20)
        lib.sphere(bm, 2, (x, 3.7, 3.45), (0.24, 0.24, 0.2), sub=2)
        shapes.rod(bm, 1, (x, 3.7, 3.95), (x, 3.7, 7.0), 0.025, 6)

    return shapes.piece(name, mats, build)


def build_back():
    return [
        window(), shelf(),
        plant("prop_bg_plant_01", (-6.6, 3.8, -0.02), 5, 1.15),
        plant("prop_bg_plant_02", (6.4, 3.6, -0.02), 9, 1.0),
        plant("prop_bg_plant_03", (0.9, 4.35, -0.02), 13, 0.75),
        lamp("prop_bg_lamp_01", -1.7, "F6B93B"), lamp("prop_bg_lamp_02", 1.9, "E4572E"),
    ]
