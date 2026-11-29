"""Middle-layer props around the tray: board, baskets, bottle, glass, cutlery, napkin, pot."""
import math
import random

import lib
import produce
import shapes
from props_room import TABLE_Z


def cutting_board():
    mats = [lib.material("board", "DDA15E", 0.6), lib.material("blade", "D5DCE2", 0.3, 0.9),
            lib.material("handle", "7A4B33", 0.5)] + produce.materials()

    def build(bm):
        lib.box(bm, 0, (-4.35, -0.55, 0.07), (2.2, 1.55, 0.14), (0, 0, 0.14), 0.06)
        lib.box(bm, 1, (-4.05, -0.95, 0.16), (1.0, 0.24, 0.025), (0, 0, 0.35), 0.008, 1)
        lib.box(bm, 2, (-4.84, -1.24, 0.19), (0.66, 0.16, 0.09), (0, 0, 0.35), 0.035)
        for n in range(7):
            lib.cylinder(bm, 3 + produce.CARROT, (-4.75 + n * 0.2, -0.45 + 0.1 * (n % 2), 0.19),
                         0.14, 0.08, (0.15 * (n % 3), 0.1, 0), 14)
        produce.carrot(bm, (-4.9, 0.0, 0.29), 0.1, 3)
        produce.round_fruit(bm, produce.TOMATO, (-3.65, -0.2, 0.41), 0.29, 3)

    return shapes.piece("prop_mid_cutting_board", mats, build)


def basket(name, centre, seed, kinds):
    random.seed(seed)
    mats = [lib.material("basket", "C98B4F", 0.85), lib.material("basket_dark", "A96E3A", 0.85)]
    mats += produce.materials()
    x, y = centre

    def build(bm):
        for level in range(4):
            r = 0.78 + level * 0.07
            shapes.lathe(bm, level % 2, [(r - 0.09, 0), (r, 0.04), (r, 0.12), (r - 0.09, 0.13)],
                         lib.transform((x, y, TABLE_Z + level * 0.13)), 22)
        for n in range(11):
            ring = 0.55 if n < 7 else 0.2
            at = (x + ring * math.cos(n * 0.9 + n // 7), y + ring * math.sin(n * 0.9 + n // 7),
                  0.58 + (0.2 if n >= 7 else 0))
            kind = kinds[n % len(kinds)]
            if kind == produce.CARROT:
                produce.carrot(bm, at, random.uniform(-0.6, 0.6), 2)
            else:
                produce.round_fruit(bm, kind, at, random.uniform(0.24, 0.31), 2)
        for n in range(8):
            if produce.CARROT in kinds:
                shapes.leaf(bm, 2 + produce.LEAF, lib.transform((x, y + 0.25, 0.5),
                            (0, -0.7, 0.4 * n)), 1.05, 0.45, rows=4)

    return shapes.piece(name, mats, build)


def drinks():
    mats = [lib.material("oil", "F4C430", 0.15), lib.material("cap", "4C9F5E", 0.5),
            lib.material("label", "FFF8E8", 0.8), lib.material("glass_milk", "FFFFFF", 0.2),
            lib.material("rim", "EAF6FB", 0.1), lib.material("straw", "E4572E", 0.5)]

    def bottle(bm):
        base = lib.transform((4.55, 0.55, TABLE_Z))
        shapes.lathe(bm, 0, [(0.3, 0), (0.36, 0.08), (0.36, 1.05), (0.14, 1.38), (0.12, 1.65)],
                     base, 18)
        shapes.lathe(bm, 2, [(0.368, 0.3), (0.368, 0.82)], base, 18)
        lib.cylinder(bm, 1, (4.55, 0.55, 1.72), 0.15, 0.2, sides=14)

    def glass(bm):
        base = lib.transform((3.55, 1.15, TABLE_Z))
        shapes.lathe(bm, 3, [(0.24, 0), (0.27, 0.06), (0.31, 0.62)], base, 18)
        shapes.lathe(bm, 4, [(0.315, 0.62), (0.33, 0.8), (0.3, 0.8), (0.295, 0.63)], base, 18)
        shapes.rod(bm, 5, (3.5, 1.15, 0.3), (3.8, 1.15, 1.2), 0.035, 8)

    return [shapes.piece("prop_mid_bottle", mats, bottle),
            shapes.piece("prop_mid_glass", mats, glass)]


def napkin_cutlery():
    cloth = [lib.material("napkin_white", "FFF8E8", 0.95), lib.material("napkin_peach", "FFC9A3", 0.95),
             lib.material("napkin_tomato", "F08A66", 0.95)]
    steel = [lib.material("cutlery", "D5DCE2", 0.3, 0.9)]

    def cutlery(bm):
        for x, fork in ((2.85, True), (3.3, False)):
            lib.box(bm, 0, (x, -1.35, 0.07), (0.11, 1.05, 0.055), bevel=0.025)
            if fork:
                lib.box(bm, 0, (x, -0.76, 0.07), (0.26, 0.16, 0.045), bevel=0.02)
                for k in (-0.095, 0, 0.095):
                    lib.box(bm, 0, (x + k, -0.55, 0.07), (0.05, 0.3, 0.035), bevel=0.012, segments=1)
            else:
                lib.sphere(bm, 0, (x, -0.62, 0.08), (0.19, 0.27, 0.055), sub=2)

    return [shapes.piece("prop_mid_napkin", cloth, lambda bm: shapes.checked(
                bm, 0, (3.08, -1.15, 0.025), 1.2, 1.5, 0.15), recalc=False),
            shapes.piece("prop_mid_cutlery", steel, cutlery)]


def pot_and_eggs():
    random.seed(21)
    mats = [lib.material("pot_teal", "5BB8B0", 0.35), lib.material("pot_knob", "7A4B33", 0.5),
            lib.material("bowl", "FFFFFF", 0.3)] + produce.materials()

    def pot(bm):
        base = lib.transform((-1.5, 3.2, TABLE_Z))
        shapes.lathe(bm, 0, [(0.55, 0), (0.7, 0.1), (0.72, 0.75), (0.76, 0.8), (0.6, 0.9),
                             (0.15, 1.0)], base, 22)
        lib.sphere(bm, 1, (-1.5, 3.2, 1.06), (0.14, 0.14, 0.11), sub=2)
        for side in (-1, 1):
            lib.box(bm, 1, (-1.5 + side * 0.85, 3.2, 0.55), (0.3, 0.2, 0.1), bevel=0.04)

    def eggs(bm):
        shapes.lathe(bm, 2, [(0.3, 0), (0.55, 0.12), (0.68, 0.36), (0.62, 0.36), (0.45, 0.16)],
                     lib.transform((-4.1, -2.2, TABLE_Z)), 20)
        for dx, dy in ((-0.22, 0), (0.18, 0.16), (0.12, -0.22)):
            produce.egg(bm, (-4.1 + dx, -2.2 + dy, 0.36), 3)

    return [shapes.piece("prop_mid_pot", mats, pot), shapes.piece("prop_mid_bowl_eggs", mats, eggs)]


def build_mid():
    veg = (produce.CARROT, produce.TOMATO, produce.TOMATO)
    fruit = (produce.ORANGE, produce.APPLE, produce.ORANGE, produce.TOMATO)
    return ([cutting_board(), basket("prop_mid_basket_veg", (-3.85, 1.9), 4, veg),
             basket("prop_mid_basket_fruit", (3.9, 2.5), 8, fruit)]
            + drinks() + napkin_cutlery() + pot_and_eggs())
