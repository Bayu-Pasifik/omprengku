# CLAUDE.md — OmprengKu (Buka Lalu Bedah)

Landing page edukasi paket makanan bergizi. Alur: **custom loader (tutup ompreng) -> "Scroll to open" -> ompreng terbuka -> tiap bagian makanan dibedah dan dijelaskan dengan animasi -> ringkasan dan CTA**.
Baca juga: `docs/PRD.md`, `docs/STYLE.md`, `docs/TASKS.md`. Kerjakan task sesuai urutan di `TASKS.md`.

## Stack
- Vite + React + TypeScript
- three, @react-three/fiber, @react-three/drei (`useProgress`, `useGLTF`, `useAnimations`)
- GSAP + ScrollTrigger, Lenis untuk smooth scroll
- Tanpa backend. Konten dari `src/data/ompreng.json`
- Output: build statis (`npm run build` -> `dist/`) untuk shared hosting

## Struktur folder
```
public/
  models/ompreng.glb     # satu GLB: ompreng + tutup + makanan + animasi
  draco/
  .htaccess
src/
  data/ompreng.json      # bagian-bagian makanan, teks, rentang scroll
  components/            # Loader, ScrollHint, PartPanel, LeaderLine, SummaryPlate, CTA
  three/                 # Scene, OmprengModel, CameraRig, Steam
  hooks/                 # useScrollProgress, useActivePart, useIsMobile
  styles/tokens.css
docs/                    # PRD, STYLE, TASKS
```

## Aturan umum
- Semua teks, nilai gizi, dan kontak ada di `ompreng.json`. Jangan hardcode di komponen.
- **Nilai gizi di repo ini hanya contoh/placeholder.** Beri tanda `"verified": false` sampai diverifikasi ahli gizi atau data resmi program. Jangan menulis klaim kesehatan yang belum terverifikasi.
- Satu komponen satu tanggung jawab, file di bawah 200 baris. TypeScript strict.
- Setiap task harus lolos `npm run build` tanpa warning. Setelah selesai, centang di `docs/TASKS.md` dan tulis ringkasan 1-2 baris.

## Alur pengalaman (state machine)
`loading` -> `ready` (tampil "Scroll to open") -> `opening` (animasi buka, scroll terkunci singkat) -> `exploring` (bedah bagian, scroll bebas) -> `summary`.
- Loader memakai `useProgress` (drei). Jangan hilang sebelum model dan font siap, dan tampil minimal 1,2 detik agar tidak berkedip.
- Saat `ready`, scroll dikunci (Lenis `stop()`) sampai pengunjung scroll/ketuk pertama; lalu mainkan animasi buka dan buka kunci setelah selesai.
- Sediakan tombol "Buka" untuk pengguna yang tidak scroll (keyboard dan aksesibilitas).

## Aturan scroll
- Satu pin utama, satu **GSAP master timeline** di-scrub oleh scroll (`scrub: 0.6`). Total 10-12 layar tinggi.
- Tiap bagian makanan = rentang progress (`range`) di JSON dengan 3 momen: **fokus** (kamera mendekat), **bedah** (bagian terangkat/berputar + label), **keluar** (kembali ke posisi).
- Sisipkan jeda ringan antar bagian (angka gizi menghitung naik, kutipan singkat).
- Progress rail di sisi layar: titik per bagian, bisa diklik untuk lompat.
- `prefers-reduced-motion`: buka ompreng lewat fade, bedah bagian tanpa gerakan kamera cepat.

## Aturan animasi Blender
- Satu animasi = satu **Action** dengan nama jelas, didorong ke NLA track:
  `lid_open` (scrub), `steam_loop` (ambient), `rice_lift`, `protein_lift`, `plant_protein_lift`, `veg_lift`, `fruit_lift`, `milk_lift` (scrub per bagian), `tray_idle` (ambient halus).
- 30 fps. Loop harus mulus (frame awal = akhir). Keyframe seperlunya, jangan bake tiap frame.
- Hanya animasi transform (posisi/rotasi/skala). Uap dan partikel dibuat di kode (sprite), bukan dari Blender.
- Export GLB: Draco aktif, Animation aktif, Always Sample Animations aktif, Group by NLA Track.
- Scrub: set `action.time = progress * duration` dan `paused = true`. Ambient: `play()` biasa.

## Aturan modeling Blender (untuk prompt Blender MCP)
- Semua mesh **Shade Smooth**; tepi tajam pakai Shade Auto Smooth / *Smooth by Angle*. Ompreng stainless diberi **Bevel** kecil agar menangkap cahaya.
- Gaya stylized semi-realistis hangat, tanpa texture besar. Makanan dibuat sederhana tapi mudah dikenali (nasi bukit halus, ayam, tempe, sayur hijau, potongan buah, kotak/gelas susu).
- Ompreng: wadah stainless berskat (5 kompartemen) + tutup terpisah. Tiap makanan adalah objek terpisah dengan origin di pusatnya agar mudah diangkat.
- **Props dapur** dibuat modular dan ringan, dikelompokkan per lapisan: `prop_fg_*` (depan), `prop_mid_*` (sekitar meja), `prop_bg_*` (belakang). Contoh: `prop_mid_cutting_board`, `prop_mid_basket_veg`, `prop_bg_window`, `prop_bg_shelf_jars`, `prop_bg_plant_01`, `prop_fg_leaf_01`.
- Meja: papan kayu terang dengan alas kotak-kotak/berpola; dinding dapur keramik terang. Palet mengikuti `STYLE.md` (cerah, tidak kusam).
- Props berulang (daun, butir nasi, sayuran kecil) dibuat satu lalu diduplikasi sebagai linked duplicate / instance.
- Penamaan: `tray_body`, `tray_lid`, `food_rice`, `food_protein`, `food_plant_protein`, `food_veg`, `food_fruit`, `food_milk`. Tanpa spasi. Transform di-apply.
- Batas: di bawah 70.000 segitiga total (ompreng dan makanan utama lebih detail, props lebih sederhana), GLB di bawah 4 MB (Draco). Normals tidak dikompres agresif.
- Di Three.js pastikan `material.flatShading = false`.

## Aturan visual: terang dan padat (WAJIB)
- Scene **harus terang dan jelas**. Dilarang latar gelap, vignette berat, fog tebal, atau bayangan hitam pekat. Pencahayaan mengikuti `docs/STYLE.md` bagian 7 (hemisphere tinggi + key + fill + environment terang, exposure 1.1-1.3).
- Scene **tidak boleh terasa kosong/hollow**. Ikuti `docs/STYLE.md` bagian 7b (tiga lapisan kedalaman, props dapur, elemen melayang). Di setiap layar, area kosong tidak boleh lebih dari sekitar sepertiga layar.
- Setelah tiap perubahan scene atau kamera, ambil screenshot pada posisi scroll 0, 0.25, 0.5, 0.75, 1 dan periksa: terang? terisi? objek utama terbaca? Catat hasilnya di "Catatan kerja".
- Latar HTML/CSS ikut terang (gradient `--sky` ke `--bg`), plus bentuk dekoratif pastel di balik panel UI.

## Aturan performa
- Satu GLB utama (ompreng + meja + props) dan opsional satu GLB kecil untuk props melayang. Gunakan instancing untuk objek berulang. Pixel ratio maksimal 2 (desktop) dan 1.5 (mobile). Bayangan lembut hanya satu cahaya utama, mati di mobile.
- Uap dengan sprite/shader ringan, maksimal 20 partikel di mobile.
- Dispose geometry, material, texture saat unmount. Target 60 fps desktop, 30 fps HP menengah.

## Deploy ke shared hosting
- `base: './'` di `vite.config.ts`. Upload isi `dist/` ke `public_html/`.
- `.htaccess`: gzip/brotli, cache `.glb`/`.js`/`.css`, MIME `.glb` = `model/gltf-binary`.

## Cara bekerja dengan saya
- Jelaskan rencana singkat sebelum mengubah banyak file.
- Jika ragu (posisi kamera, copy teks, data gizi), tanyakan satu pertanyaan, jangan menebak diam-diam.
- Jangan menambah dependency tanpa alasan; sebutkan dampak ukuran bundle.
