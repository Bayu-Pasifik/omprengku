# OmprengKu (Buka Lalu Bedah)

Landing page edukasi paket makanan bergizi: ompreng 3D yang dibuka lalu dibedah bagian demi bagian lewat scroll.

Dokumen: [PRD](docs/PRD.md), [gaya visual](docs/STYLE.md), [daftar task](docs/TASKS.md), [membangun model](docs/BLENDER_PROMPTS.md).

## Menjalankan

Butuh Node.js 20.19 atau lebih baru.

```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil di dist/
npm run preview  # cek hasil build
```

## Mengganti isi

Semua teks, angka, dan kontak ada di `src/data/ompreng.json`.

| Bagian | Isi |
|---|---|
| `site` | Judul, tagline, deskripsi, `url` domain, `contact` WhatsApp, `programUrl` |
| `ui` | Teks tombol dan label |
| `parts[]` | Judul, peran, penjelasan, `facts`, `interlude`, warna |
| `summary` | Judul dan poin ringkasan |

- `contact` diisi angka saja dengan kode negara, misalnya `62812...`. Selama masih berisi `x`, tombol WhatsApp nonaktif.
- Biarkan `verified: false` sampai angka diperiksa ahli gizi atau data resmi program. Selama `false`, halaman menampilkan badge "Contoh". Ubah menjadi `true` per bagian setelah diverifikasi.
- Isi `site.url` (misalnya `https://domainanda.id/`) agar gambar pratinjau tautan muncul saat dibagikan.

## Mengatur scroll dan kamera

- `timeline.screens`: panjang perjalanan scroll dalam satuan tinggi layar.
- `parts[].range`: rentang progress 0 sampai 1 untuk tiap bagian. Buat berurutan dan tidak bertumpuk.
- `parts[].camera`: titik fokus, jarak, dan sisi panel.
- `shots`: posisi kamera untuk fase siap, terbuka, ringkasan, dan penutup.
- `parts[].theme`: elemen melayang dan props yang membesar saat bagian aktif.

Koordinat kamera memakai sumbu three.js. Titik Blender `(x, y, z)` menjadi `(x, z, -y)`.

## Mengganti model

Model dibangun oleh script di `blender/` (lihat [panduan](docs/BLENDER_PROMPTS.md)) dan di-export ke `public/models/ompreng.glb`. Jika memakai model buatan sendiri, nama berikut harus tetap sama:

- Objek: `tray_root`, `tray_body`, `tray_lid`, dan nama pada `parts[].node` (`food_rice`, `food_protein`, `food_plant_protein`, `food_veg`, `food_fruit`, `food_milk`)
- Animasi: `lid_open`, `tray_idle`, dan nama pada `parts[].clip`
- Props yang disebut di `parts[].theme.props`

Batas: di bawah 70.000 segitiga dan GLB di bawah 4 MB (Draco).

## GitHub Pages

Situs: <https://bayu-pasifik.github.io/omprengku/>

Setiap push ke `main` menjalankan workflow `.github/workflows/pages.yml` yang mem-build dan menerbitkan `dist/`. Jika pindah domain, ganti `site.url` di `src/data/ompreng.json`.

## Deploy ke shared hosting

1. `npm run build`
2. Upload **isi** folder `dist/` ke `public_html/`, termasuk file tersembunyi `.htaccess`.
3. Buka domain di desktop dan HP, lalu pastikan model tampil dan tombol "Buka" berfungsi.

Path build bersifat relatif, jadi situs juga bisa dipasang di subfolder.

## Catatan

Angka gizi di repo ini hanya contoh. Halaman ini bukan pengganti saran ahli gizi atau tenaga kesehatan.
