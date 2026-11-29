"""Shared mesh and material helpers for the OmprengKu Blender build."""
import math
import bmesh
import bpy
from mathutils import Euler, Matrix, Vector


def _linear(channel):
    return channel / 12.92 if channel <= 0.04045 else ((channel + 0.055) / 1.055) ** 2.4


def material(name, hex_color, rough=0.8, metal=0.0, double_sided=False):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    mat.use_nodes = True
    rgb = [_linear(int(hex_color[i:i + 2], 16) / 255) for i in (0, 2, 4)]
    bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    mat.diffuse_color = (*rgb, 1)
    mat.use_backface_culling = not double_sided
    return mat


def transform(loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
    return Matrix.LocRotScale(Vector(loc), Euler(rot), Vector(scale))


def tag(verts, index):
    for vert in verts:
        for face in vert.link_faces:
            face.material_index = index


def sphere(bm, index, loc, scale, rot=(0, 0, 0), sub=1):
    made = bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
    bmesh.ops.transform(bm, matrix=transform(loc, rot, scale), verts=made["verts"])
    tag(made["verts"], index)
    return made["verts"]


def cylinder(bm, index, loc, radius, depth, rot=(0, 0, 0), sides=16, top=None):
    made = bmesh.ops.create_cone(
        bm, cap_ends=True, segments=sides, radius1=radius,
        radius2=radius if top is None else top, depth=depth)
    bmesh.ops.transform(bm, matrix=transform(loc, rot), verts=made["verts"])
    tag(made["verts"], index)
    return made["verts"]


def box(bm, index, loc, size, rot=(0, 0, 0), bevel=0.03, segments=2):
    part = bmesh.new()
    bmesh.ops.create_cube(part, size=1)
    bmesh.ops.scale(part, vec=size, verts=part.verts)
    if bevel:
        bmesh.ops.bevel(part, geom=part.edges, offset=bevel, segments=segments,
                        affect="EDGES", profile=0.5)
    return merge(bm, part, index, transform(loc, rot))


def merge(bm, part, index, matrix):
    verts = [bm.verts.new(matrix @ v.co) for v in part.verts]
    part.verts.index_update()
    for face in part.faces:
        made = bm.faces.new([verts[v.index] for v in face.verts])
        made.material_index = index
    part.free()
    return verts


def ring(bm, cx, cy, width, depth, radius, z, corner=6):
    """Rounded-rectangle vertex loop, counter-clockwise."""
    radius = max(0.02, min(radius, width / 2, depth / 2))
    verts = []
    corners = ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270))
    for sx, sy, start in corners:
        ox = cx + sx * (width / 2 - radius)
        oy = cy + sy * (depth / 2 - radius)
        for i in range(corner + 1):
            a = math.radians(start + 90 * i / corner)
            verts.append(bm.verts.new((ox + radius * math.cos(a), oy + radius * math.sin(a), z)))
    return verts


def bridge(bm, a, b, index=0):
    count = len(a)
    for i in range(count):
        j = (i + 1) % count
        bm.faces.new((a[i], a[j], b[j], b[i])).material_index = index


def finish(name, bm, mats, location=None, angle=50, recalc=True):
    """Turn a bmesh into a smooth-shaded object with its origin at the bounds centre."""
    if recalc:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if location is None:
        lows = [min(v.co[i] for v in bm.verts) for i in range(3)]
        highs = [max(v.co[i] for v in bm.verts) for i in range(3)]
        location = [(lows[i] + highs[i]) / 2 for i in range(3)]
    bmesh.ops.translate(bm, vec=-Vector(location), verts=bm.verts)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for mat in mats:
        mesh.materials.append(mat)
    mesh.shade_smooth()
    mesh.set_sharp_from_angle(angle=math.radians(angle))
    obj = bpy.data.objects.new(name, mesh)
    obj.location = location
    bpy.context.scene.collection.objects.link(obj)
    return obj
