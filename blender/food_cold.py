"""Fresh items: orange slices and a milk carton."""
import math

import lib
import shapes
import tray

RIND, PITH, PULP = 0, 1, 2
SEGMENTS, STEPS = 5, 4


def _slice(bm, matrix, radius=0.34, thick=0.12):
    """Standing half-disc: rind ring, pith ring and pulp segments split by pale membranes."""
    angles, pulp = [0.0], []
    span = 180 / SEGMENTS
    for segment in range(SEGMENTS):
        start = segment * span
        marks = [start + 2] + [start + 2 + (span - 4) * k / STEPS for k in range(1, STEPS + 1)]
        for mark in marks + [start + span]:
            if mark - angles[-1] > 0.01:
                pulp.append(angles[-1] >= start + 1.9 and mark <= start + span - 1.9)
                angles.append(mark)
    scales = (1.0, 0.9, 0.82)
    faces = []
    for y in (-thick / 2, thick / 2):
        rows = [[bm.verts.new(matrix @ _point(radius * s, a, y)) for a in angles] for s in scales]
        hub = bm.verts.new(matrix @ _point(0, 0, y))
        for i, is_pulp in enumerate(pulp):
            for k, colour in ((0, RIND), (1, PITH)):
                faces.append(((rows[k][i], rows[k][i + 1], rows[k + 1][i + 1], rows[k + 1][i]), colour))
            faces.append(((rows[2][i], rows[2][i + 1], hub), PULP if is_pulp else PITH))
        faces.append((None, (rows, hub)))
    for corners, colour in faces:
        if corners:
            bm.faces.new(corners).material_index = colour
    (front, hub_a), (back, hub_b) = [item[1] for item in faces if item[0] is None]
    for i in range(len(angles) - 1):
        bm.faces.new((front[0][i], back[0][i], back[0][i + 1], front[0][i + 1])).material_index = RIND
    for end in (0, -1):
        edge_a = [front[k][end] for k in range(3)] + [hub_a]
        edge_b = [back[k][end] for k in range(3)] + [hub_b]
        for k, colour in enumerate((RIND, PITH, PULP)):
            bm.faces.new((edge_a[k], edge_a[k + 1], edge_b[k + 1], edge_b[k])).material_index = colour


def _point(radius, degrees, y):
    from mathutils import Vector
    a = math.radians(degrees)
    return Vector((radius * math.cos(a), y, radius * math.sin(a)))


def orange():
    mats = [lib.material("orange_rind", "FF8C1A", 0.65), lib.material("orange_pith", "FFF1D6", 0.8),
            lib.material("orange_pulp", "FFAE2E", 0.5)]

    def build(bm):
        for n, (x, y) in enumerate(((-0.07, -0.27), (0.05, -0.09), (-0.05, 0.09), (0.07, 0.27))):
            lean = lib.transform((x, y, 0), (math.radians(-22), 0, 0.12 * (n % 2) - 0.06))
            _slice(bm, lean, 0.36, 0.12)

    obj = shapes.piece("food_fruit", mats, build, angle=35)
    cx, cy = tray.centre("fruit")
    obj.location = (cx, cy, tray.FLOOR - 0.01 + obj.dimensions.z / 2)
    return obj


def milk():
    mats = [lib.material("carton", "FFFDF6", 0.55), lib.material("carton_blue", "6EC1E4", 0.55),
            lib.material("carton_leaf", "7CC47A", 0.7, 0, True), lib.material("carton_cap", "E4572E", 0.45),
            lib.material("carton_drop", "FFFFFF", 0.4)]

    def build(bm):
        lib.box(bm, 0, (0, 0, 0.47), (0.66, 0.62, 0.94), bevel=0.05)
        lib.box(bm, 1, (0, 0, 0.36), (0.672, 0.632, 0.46), bevel=0.05)
        _gable(bm)
        lib.sphere(bm, 4, (0, -0.325, 0.38), (0.15, 0.012, 0.17), sub=2)
        for turn in (0.45, 2.69):
            shapes.leaf(bm, 2, lib.transform((0, -0.335, 0.66), (math.pi / 2, -turn, 0)), 0.2, 0.11, 0.0)
        lib.cylinder(bm, 3, (0, -0.17, 1.12), 0.11, 0.1, (math.radians(38), 0, 0), 16)

    obj = shapes.piece("food_milk", mats, build, angle=35)
    obj.location = (2.9, 0.2, obj.dimensions.z / 2 - 0.012)
    return obj


def _gable(bm):
    base = [bm.verts.new((x, y, 0.93)) for x, y in
            ((-0.31, -0.29), (0.31, -0.29), (0.31, 0.29), (-0.31, 0.29))]
    ridge = [bm.verts.new((x, 0, 1.18)) for x in (-0.31, 0.31)]
    fin = [bm.verts.new((x, 0, 1.26)) for x in (-0.31, 0.31)]
    shape = ((base[0], base[1], ridge[1], ridge[0]), (base[2], base[3], ridge[0], ridge[1]),
             (base[1], base[2], ridge[1]), (base[3], base[0], ridge[0]),
             (ridge[0], ridge[1], fin[1], fin[0]))
    for corners in shape:
        bm.faces.new(corners).material_index = 0
