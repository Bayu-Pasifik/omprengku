# TASKS — OmprengKu

Kerjakan berurutan. Centang `[x]` setelah selesai dan diuji. Jangan lompat fase.

## Fase 0 — Persiapan
- [x] Tentukan menu contoh (nasi, lauk hewani, lauk nabati, sayur, buah, susu)
- [x] Tulis teks placeholder tiap bagian + tandai `verified: false`
- [x] Siapkan Blender + Blender MCP, uji dengan objek sederhana
- [x] Inisialisasi repo, salin `CLAUDE.md` dan folder `docs/`

## Fase 1 — Prototype modeling dan animasi (M1)
- [x] Buat `tray_body` (ompreng 5 kompartemen) dan `tray_lid` — smooth + bevel
- [x] Buat satu makanan dulu (`food_rice`) dan uji tampilan
- [x] Buat animasi `lid_open` (NLA track) dan `rice_lift`
- [x] Cek: halus, di bawah 40k segitiga, export GLB + Draco + animasi
- [x] Simpan prompt Blender MCP yang berhasil di `docs/BLENDER_PROMPTS.md`

## Fase 1b — Scene dapur terang dan padat
- [x] Buat meja kayu terang + alas berpola dan dinding dapur keramik terang
- [x] Buat props belakang: jendela, rak toples, tanaman pot, lampu gantung (`prop_bg_*`)
- [x] Buat props tengah: talenan, keranjang sayur/buah, botol, gelas, sendok-garpu, serbet (`prop_mid_*`)
- [x] Buat props depan: daun, bumbu, sendok kecil (`prop_fg_*`)
- [x] Pasang pencahayaan terang sesuai `STYLE.md` 7 dan tone mapping ACES
- [x] Screenshot scroll 0, 0.25, 0.5, 0.75, 1: pastikan terang, tidak ada ruang kosong besar
- [ ] Cek ukuran: di bawah 70k segitiga, GLB di bawah 4 MB, uji cepat di HP

## Fase 2 — Setup proyek
- [x] Inisialisasi Vite + React + TypeScript
- [x] Pasang three, @react-three/fiber, drei, gsap, lenis
- [x] Buat `tokens.css` dari `STYLE.md`
- [x] Buat `ompreng.json` + tipe TypeScript sesuai PRD
- [x] Konfigurasi Draco loader, tampilkan `ompreng.glb`

## Fase 3 — Loader dan "Scroll to open"
- [x] Loader custom memakai `useProgress` (ring progress, uap, min 1,2 detik)
- [x] Transisi loader ke scene (match cut tutup)
- [x] State machine: loading -> ready -> opening -> exploring -> summary
- [x] Kunci scroll di `ready`, teks "Scroll untuk membuka" + tombol "Buka"
- [x] Mainkan `lid_open` + semburan uap, lalu buka kunci scroll

## Fase 4 — Bedah bagian
- [x] Satu pin utama + master timeline GSAP (scrub) + Lenis
- [x] `CameraRig`: fokus per bagian dari `ompreng.json`
- [x] `PartPanel` + `LeaderLine` (stroke-dashoffset) + badge "Contoh"
- [x] Hubungkan animasi `*_lift` ke rentang scroll tiap bagian (maju dan mundur)
- [x] Progress rail berwarna + lompat ke bagian
- [x] Jeda ringan antar bagian (angka naik / fakta singkat)

## Fase 5 — Model lengkap (M2)
- [x] Buat semua makanan: nasi, lauk hewani, lauk nabati, sayur, buah, susu
- [x] Animasi `*_lift` untuk tiap bagian dan `steam_loop`/`tray_idle` ambient
- [x] Variasi props per bagian (sayur: banyak daun/sayur; buah: keranjang dan potongan buah; susu: botol/gelas)
- [x] Elemen melayang ambient (daun, butir nasi, sparkle) dengan batas jumlah di mobile
- [x] Ringkasan: semua bagian turun dan tersusun, panel ringkasan
- [x] Penutup: tutup menutup halus + CTA
- [x] Export `ompreng.glb`, cek di bawah 4 MB

## Fase 6 — Mobile dan performa (M3)
- [x] `useIsMobile` + fallback: pixel ratio 1.5, bayangan mati, uap dikurangi
- [ ] Uji scroll lock dan pin di Android dan iOS Safari
- [x] Fallback tanpa WebGL (versi 2D berurutan)
- [x] Hormati `prefers-reduced-motion`
- [ ] Lighthouse mobile: Performance minimal 70, Accessibility minimal 90
- [ ] Review kecerahan dan kepadatan di HP (kecerahan layar rendah): objek utama tetap jelas, tidak ada layar kosong

## Fase 6b — Konten
- [ ] Verifikasi isi dan nilai gizi dengan ahli gizi / data resmi, set `verified: true`
- [ ] Lengkapi kontak dan tautan program
- [x] Meta SEO, Open Graph, favicon
- [x] Pastikan foto/logo milik sendiri atau berlisensi

## Fase 7 — Deploy (M4)
- [x] `vite.config.ts` dengan `base: './'`
- [x] `.htaccess` (gzip/brotli, cache, MIME `.glb`)
- [ ] `npm run build`, upload isi `dist/` ke shared hosting
- [ ] Uji di domain asli (desktop + HP)
- [x] README singkat: cara ganti menu, teks, dan model

## Backlog (opsional)
- [ ] Pilihan menu harian (beberapa set model makanan)
- [ ] Counter porsi bergaya realtime dengan label "Data contoh"
- [ ] Kuis singkat setelah ringkasan
- [ ] Suara ambient dapur (default mati)
- [ ] Poster ringkasan yang bisa diunduh

## Catatan kerja
<!-- Claude Code: tulis ringkasan singkat tiap task selesai di sini -->
- Fase 0 (2026-11-29): menu contoh dan teks placeholder di `src/data/ompreng.json` (semua `verified: false`). Susu berada di luar 5 skat ompreng.
- Blender MCP diuji (Blender 5.3.0): export GLB + Draco + animasi `NLA_TRACKS` berhasil. Catatan Fase 1: ubah scene dari 24 fps ke 30 fps.
- Fase 1: tray, tutup, nasi, `lid_open`, `rice_lift` jadi. 9.832 segitiga, GLB 53 KB dengan Draco, dicek visual di Blender.
- Fase 1b (modeling): meja, alas kotak-kotak, dinding keramik, props 3 lapisan. 27.216 segitiga, GLB 198 KB. Pencahayaan dan screenshot dikerjakan setelah web jalan (Fase 2).
- Fase 2: Vite + React + TS, token warna, konten bertipe, GLB tampil lewat Draco lokal (`public/draco`). Build tanpa warning.
- Fase 3: loader (progress asli, min 1,2 detik), match cut, state machine, kunci scroll + tombol "Buka", `lid_open` + semburan uap. Diuji di browser: loader, ready, buka lewat scroll.
- Fase 4: pin + timeline scrub 0.6 + Lenis, kamera fokus per bagian, panel + garis penunjuk + badge "Contoh", animasi *_lift terhubung ke scroll, rail, fakta singkat dan angka naik. Dicek di browser, tanpa error console.
- Fase 5: enam makanan jadi, `*_lift` + `tray_idle` di Blender. `steam_loop` tidak dibuat di Blender: uap dibuat di kode (`Steam.tsx`) sesuai aturan.
- Fase 5 selesai: ringkasan, tutup menutup + CTA, variasi props dan elemen melayang. GLB 260 KB, 34.324 segitiga. Kontak masih placeholder sehingga tombol WhatsApp nonaktif.
- Screenshot desktop 1280x720 di scroll 0, 0.25, 0.5, 0.75, 0.87, 1: terang, tidak ada area gelap atau kosong besar, objek utama terbaca, panel sinkron dengan bagian. Tanpa error console.
- Cek ukuran (Fase 1b): 34.324 segitiga dan GLB 260 KB lolos batas. Belum dicentang karena uji di HP asli belum dilakukan.
- Fase 6: profil mobile (dpr 1.5, tanpa bayangan, partikel dikurangi), fallback 2D tanpa WebGL, reduced motion. Diuji dengan emulasi 390x844 di Chromium desktop, bukan di HP asli.
- Fase 6b: meta SEO, Open Graph, favicon. Semua gambar dan model dibuat sendiri (script Blender, render sendiri); font Google Fonts (OFL), dekoder Draco (Apache 2.0). Isi `site.url` setelah domain ada.
- Lighthouse mobile (build produksi, server lokal, Chrome headless, belum dicentang): Accessibility 100. Performance 64-69 dengan throttling simulasi bawaan (target 70 belum tercapai), 79-81 dengan `--throttling-method=devtools`. Penahan utama: eksekusi JavaScript scene 3D (TBT sekitar 700 ms). Ukur ulang di hosting asli.
- GitHub Pages (2026-11-29): https://bayu-pasifik.github.io/omprengku/ terbit otomatis dari `main`. Diuji di Chromium desktop: model tampil, tombol "Buka" dan rail berfungsi, tanpa error. Lighthouse mobile di alamat ini: Accessibility 100, Performance 46-47 (satu dari tiga run gagal menghitung skor), belum memenuhi target 70. Task shared hosting di Fase 7 tetap terbuka.
