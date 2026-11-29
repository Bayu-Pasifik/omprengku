"""Small raw ingredients shared by the middle and foreground props."""
import math
import random

import lib
import shapes


def materials():
    return [
        lib.material("carrot", "F58A2E", 0.7), lib.material("tomato", "E84A32", 0.4),
        lib.material("orange_skin", "FFA126", 0.65), lib.material("apple", "A8D65A", 0.4),
        lib.material("leaf_green", "4C9F5E", 0.7, 0, True), lib.material("egg", "F9E3C4", 0.6),
        lib.material("chili", "D93A2B", 0.35), lib.material("garlic", "FFF3E4", 0.6),
        lib.material("shallot", "B5446E", 0.45),
    ]


CARROT, TOMATO, ORANGE, APPLE, LEAF, EGG, CHILI, GARLIC, SHALLOT = range(9)


def carrot(bm, at, turn, offset=0):
    x, y, z = at
    ux, uy = math.cos(turn), math.sin(turn)
    tip = (x + ux * 0.9, y + uy * 0.9, z)
    shapes.rod(bm, offset + CARROT, at, tip, 0.16, 12, 0.02)
    for spread in (-0.5, 0, 0.5):
        shapes.leaf(bm, offset + LEAF, lib.transform(at, (0, -0.3, turn + math.pi + spread)),
                    0.42, 0.16, rows=3)


def round_fruit(bm, kind, at, radius, offset=0):
    lib.sphere(bm, offset + kind, at, (radius, radius, radius * 0.92), sub=2)
    top = (at[0], at[1], at[2] + radius * 0.9)
    shapes.leaf(bm, offset + LEAF, lib.transform(top, (0, -0.35, random.uniform(0, 6.3))),
                radius, radius * 0.55, rows=3)


def egg(bm, at, offset=0):
    lib.sphere(bm, offset + EGG, at, (0.17, 0.22, 0.17), (0, 0, random.uniform(0, 3.1)), sub=2)


def chili(bm, at, turn, offset=0):
    x, y, z = at
    points = [(x + math.cos(turn + k * 0.16) * k * 0.17, y + math.sin(turn + k * 0.16) * k * 0.17, z)
              for k in range(5)]
    for k, radius in enumerate((0.09, 0.085, 0.068, 0.045)):
        shapes.rod(bm, offset + CHILI, points[k], points[k + 1], radius, 8, radius * 0.65)
    shapes.rod(bm, offset + LEAF, (x, y, z), (x - math.cos(turn) * 0.16, y - math.sin(turn) * 0.16,
                                              z + 0.05), 0.035, 6)


def bulb(bm, kind, at, radius, offset=0):
    shapes.lathe(bm, offset + kind, [(radius * 0.35, 0), (radius, radius * 0.45),
                 (radius * 0.85, radius), (radius * 0.2, radius * 1.45), (0.012, radius * 1.8)],
                 lib.transform(at), 10)
