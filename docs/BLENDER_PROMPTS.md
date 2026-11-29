# Blender — cara membangun ulang model

Model dibuat lewat script Python di folder `blender/` yang dijalankan dengan Blender MCP (diuji di Blender 5.3.0). Seluruh isi file Blender yang sedang terbuka akan dihapus, jadi jalankan di file kosong.

## Prompt yang berhasil

> Jalankan `blender/build.py` lewat Blender MCP untuk membangun ulang scene dan meng-export `public/models/ompreng.glb`, lalu jalankan `blender/preview.py` (`setup()`) dan tampilkan lewat kamera pada frame 1 dan 33.

Kode yang dikirim ke `execute_blender_code`:

```python
ROOT = r"D:\Coding\Web\omprengku"
g = {"ROOT": ROOT, "__name__": "omprengku_build"}
exec(open(ROOT + r"\blender\build.py", encoding="utf-8").read(), g)
exec(open(ROOT + r"\blender\preview.py", encoding="utf-8").read(), g)
g["setup"]()
```

## Isi script

| File | Isi |
|---|---|
| `lib.py` | Material, primitif bmesh, smooth shading, origin di pusat objek |
| `tray.py` | `tray_body` (5 skat) dan `tray_lid`, bevel dibentuk dari profil ring |
| `rice.py` | `food_rice`: gundukan halus dan butir nasi |
| `animate.py` | Satu Action per clip, didorong ke NLA track dengan nama yang sama |
| `preview.py` | Cahaya dan kamera pratinjau (tidak ikut di-export) |
| `build.py` | Membangun scene lalu export GLB |

## Catatan yang terbukti penting

- Scene harus 30 fps sebelum keyframe dibuat.
- Export: `export_animation_mode="NLA_TRACKS"`, Draco aktif, kuantisasi normal 12.
- Smooth by angle memakai `mesh.set_sharp_from_angle`. Permukaan datar besar perlu ring pendukung di tepinya supaya shading tidak belang.
- `steam_loop` tidak dibuat di Blender karena uap dibuat di kode (sprite).
