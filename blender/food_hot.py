"""Cooked dishes: roast chicken, tempeh and stir-fried greens."""
import math
import random

import lib
import shapes
import tray

REST = tray.FLOOR - 0.01


def _settle(obj, key):
    cx, cy = tray.centre(key)
    obj.location = (cx, cy, REST + obj.dimensions.z / 2)
    return obj


def _drumstick(bm, at, turn):
    lie = lib.transform(at, (0, math.radians(90), turn))
    meat = [(0.03, 0.0), (0.12, 0.03), (0.175, 0.1), (0.185, 0.19), (0.155, 0.29),
            (0.1, 0.39), (0.065, 0.48), (0.055, 0.52)]
    shapes.lathe(bm, 0, meat, lie, 16)
    for z, radius in ((0.1, 0.178), (0.21, 0.185), (0.32, 0.14)):
        shapes.lathe(bm, 1, [(radius * 0.99, z), (radius * 1.025, z + 0.012),
                             (radius * 0.97, z + 0.026)], lie, 16)
    shapes.rod(bm, 2, lie @ _v(0.5), lie @ _v(0.66), 0.036, 10)
    for side in (-0.035, 0.035):
        lib.sphere(bm, 2, lie @ _v(0.67, side), (0.05, 0.05, 0.05), sub=2)


def _v(along, side=0.0):
    from mathutils import Vector
    return Vector((0, side, along))


def chicken():
    mats = [lib.material("chicken", "C8742C", 0.7), lib.material("chicken_grill", "8A4318", 0.75),
            lib.material("bone", "F5E9D2", 0.6)]

    def build(bm):
        _drumstick(bm, (-0.34, -0.17, 0), 0.22)
        _drumstick(bm, (0.34, 0.19, 0.02), math.pi + 0.18)

    return _settle(shapes.piece("food_protein", mats, build, angle=60), "protein")


def tempeh():
    random.seed(17)
    mats = [lib.material("tempeh", "D9982F", 0.75), lib.material("tempeh_bean", "F3D595", 0.8)]

    def build(bm):
        for n, x in enumerate((-0.25, 0.01, 0.27)):
            tilt = lib.transform((x, 0.02 * (n % 2), 0.03 * n), (0, math.radians(-17), 0.06 * (n - 1)))
            lib.box(bm, 0, tilt.translation, (0.34, 0.7, 0.13), tilt.to_euler(), 0.035)
            for row in range(5):
                for column in range(3):
                    local = _bean_spot(column, row)
                    lib.sphere(bm, 1, tilt @ local, (0.042, 0.032, 0.018),
                               (0, math.radians(-17), random.uniform(0, 3.1)))

    return _settle(shapes.piece("food_plant_protein", mats, build), "plant")


def _bean_spot(column, row):
    from mathutils import Vector
    return Vector((-0.1 + column * 0.1 + random.uniform(-0.025, 0.025),
                   -0.27 + row * 0.135 + random.uniform(-0.03, 0.03), 0.064))


def greens():
    random.seed(29)
    mats = [lib.material("spinach", "3E8F4A", 0.65, 0, True),
            lib.material("spinach_light", "66B25C", 0.65, 0, True),
            lib.material("carrot", "F58A2E", 0.7), lib.material("carrot_core", "FFB35C", 0.7)]

    def build(bm):
        for n in range(42):
            turn = random.uniform(0, math.tau)
            length = random.uniform(0.32, 0.46)
            x = random.uniform(-0.36, 0.36) - math.cos(turn) * length / 2
            y = random.uniform(-0.27, 0.27) - math.sin(turn) * length / 2
            tilt = (random.uniform(-0.35, 0.35), random.uniform(-0.3, 0.3), turn)
            shapes.leaf(bm, n % 2, lib.transform((x, y, 0.03 + 0.24 * n / 42), tilt),
                        length, length * 0.62, 0.16, rows=4)
        for n in range(13):
            angle = n * 2.39
            reach = 0.1 + 0.34 * ((n % 5) / 5)
            at = (reach * math.cos(angle) * 1.2, reach * math.sin(angle) * 0.85, 0.27 + 0.02 * (n % 3))
            spin = (random.uniform(-0.4, 0.4), random.uniform(-0.4, 0.4), 0)
            lib.cylinder(bm, 2, at, 0.095, 0.05, spin, 14)
            lib.cylinder(bm, 3, (at[0], at[1], at[2] + 0.003), 0.048, 0.052, spin, 10)

    return _settle(shapes.piece("food_veg", mats, build, angle=60), "veg")
