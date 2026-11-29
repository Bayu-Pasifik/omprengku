# PRD — OmprengKu (Buka Lalu Bedah)

**Versi:** 0.1 (draft) | **Status:** siap dikerjakan dengan Claude Code

## 1. Ringkasan
Landing page edukasi berbentuk satu ompreng 3D. Pengunjung melihat loader berupa tutup ompreng, membaca "Scroll to open", lalu scroll untuk membuka ompreng. Tiap bagian makanan (nasi, lauk hewani, lauk nabati, sayur, buah, susu) terangkat dan dijelaskan fungsinya dengan animasi. Ditutup dengan ringkasan "piring gizi seimbang" dan ajakan (CTA).

## 2. Latar belakang dan masalah
- Materi gizi biasanya berupa poster atau teks panjang yang jarang dibaca.
- Orang tua, siswa, dan masyarakat perlu cara cepat memahami isi paket makanan dan manfaatnya.
- Penyelenggara program atau usaha katering butuh halaman yang menarik, ramah dibuka dari HP.

## 3. Tujuan
1. Menjelaskan isi satu paket makanan bergizi secara visual dalam satu perjalanan scroll 10-12 layar.
2. Membuat pengunjung bertahan sampai akhir lewat interaksi "buka lalu bedah".
3. Menyediakan struktur yang mudah diganti isi (menu, teks, nilai gizi) lewat satu file JSON.
4. Bisa dipakai ulang sebagai template untuk katering, sekolah, atau program gizi lain.

## 3b. Prinsip visual
- **Terang dan jelas:** seluruh pengalaman memakai pencahayaan cerah dan palet segar. Tidak ada tema gelap.
- **Padat dan hidup:** ompreng berada di tengah scene dapur yang ramai (meja, props, rak, jendela, tanaman) dengan tiga lapisan kedalaman. Tidak ada layar yang terasa kosong.
- Kriteria ini diperlakukan sebagai persyaratan, bukan sekadar preferensi (lihat bagian 9 dan 10).

## 4. Non-tujuan (v1)
- Tidak menggantikan saran ahli gizi atau tenaga kesehatan.
- Tidak ada perhitungan gizi personal, login, atau database.
- Tidak ada CMS dan tidak ada multi-bahasa (hanya Bahasa Indonesia).
- Tidak mewakili publikasi resmi instansi kecuali isinya sudah diverifikasi dan disetujui.

## 5. Pengguna
| Pengguna | Kebutuhan |
|---|---|
| **Orang tua dan siswa** (utama) | Memahami isi ompreng dan manfaat tiap bagian dengan cepat dari HP |
| **Relawan, guru, kader posyandu** | Bahan edukasi yang menarik untuk ditunjukkan ke orang lain |
| **Pengelola dapur/katering** | Halaman profil menu yang meyakinkan |
| **Pembuat situs** (Bayu) | Template yang bisa dipakai ulang |

## 6. Storyboard (target 11 layar scroll)
| No | Fase | Kamera / animasi | Konten |
|---|---|---|---|
| 0 | **Loader** | Tutup ompreng di atas meja dapur terang (sudah ada props tipis di sekitar), ring progress terisi, uap tipis | Persentase, teks "Menyiapkan hidangan..." |
| 1 | **Scroll to open** | Ompreng diam berputar pelan, teks berkedip halus + panah | "Scroll untuk membuka" |
| 2 | **Buka** | Tutup terangkat dan miring, uap keluar, kamera naik ke atas | Judul besar: "Isi ompreng hari ini" |
| 3 | **Nasi / karbohidrat** | Zoom ke kompartemen nasi, nasi terangkat, label + garis penunjuk | Sumber energi; contoh porsi |
| 4 | **Lauk hewani / protein** | Zoom ke lauk, terangkat dan berputar | Fungsi protein; contoh bahan |
| 5 | **Lauk nabati** | Zoom, terangkat | Protein nabati, serat |
| 6 | **Sayur** | Zoom, daun bergerak ringan | Vitamin, mineral, serat |
| 7 | **Buah** | Zoom, potongan buah muncul bergantian | Vitamin, pelengkap |
| 8 | **Susu** | Zoom, gelas/kotak terangkat | Kalsium dan pelengkap protein |
| 9 | **Ringkasan** | Semua bagian turun kembali, tersusun menjadi piring seimbang | Ringkasan gizi dalam satu layar |
| 10 | **Penutup / CTA** | Tutup kembali menutup halus, ompreng berputar | Ajakan (bagikan, kontak, info program) |

Setiap fase bedah (3-8) punya 3 momen: fokus, bedah, keluar. Jeda ringan di antara bagian: angka gizi menghitung naik atau satu fakta singkat.

## 7. Fitur v1
### Must have
- **F1 Custom loader** berbasis progress asli (tutup ompreng dan ring/uap), tampil minimal 1,2 detik.
- **F2 "Scroll to open"** dengan kunci scroll, tombol "Buka" sebagai alternatif, dan animasi buka.
- **F3 Bedah bagian** dengan kamera, animasi terangkat, label, garis penunjuk, dan panel teks per bagian.
- **F4 Panel gizi** per bagian (peran, contoh, 1-2 angka contoh) dengan penanda "contoh/belum diverifikasi" bila perlu.
- **F5 Progress rail** dan lompat ke bagian.
- **F6 Ringkasan + CTA** (bagikan, kontak, tautan program).
- **F7 Fallback mobile dan fallback tanpa WebGL** (versi 2D berurutan, animasi CSS).

### Should have
- Pilihan menu hari ini (ganti isi lewat JSON dan beberapa model makanan alternatif).
- Counter "porsi disiapkan hari ini" bergaya realtime dengan label "Data contoh".
- Meta SEO, Open Graph, favicon.

### Could have
- Suara ambient dapur (default mati).
- Mode kuis singkat setelah ringkasan.
- Tombol unduh poster ringkasan.

## 8. Struktur data (`ompreng.json`)
```json
{
  "site": { "title": "...", "tagline": "...", "contact": "62812xxxxxxx" },
  "parts": [
    {
      "id": "rice",
      "node": "food_rice",
      "clip": "rice_lift",
      "range": [0.22, 0.32],
      "title": "Nasi",
      "role": "Sumber energi",
      "text": "Karbohidrat memberi tenaga untuk beraktivitas dan belajar.",
      "facts": [{ "label": "Contoh porsi", "value": "..." }],
      "verified": false
    }
  ],
  "summary": { "headline": "...", "points": ["..."] }
}
```

## 9. Persyaratan non-fungsional
- **Performa:** 60 fps desktop, minimal 30 fps HP menengah. Scroll tetap halus setelah ompreng terbuka.
- **Kecerahan dan kepadatan:** tidak ada area hitam/abu gelap pada scene; di tiap layar area kosong tidak lebih dari sekitar sepertiga layar; kontras objek utama terhadap latar tetap jelas.
- **Ukuran aset:** GLB di bawah 4 MB, JS bundle (gzip) di bawah 500 KB di luar three.
- **Kompatibilitas:** Chrome, Safari iOS 15+, Firefox, Edge terbaru; WebGL2 dengan fallback 2D.
- **Aksesibilitas:** kontras AA, `prefers-reduced-motion`, tombol "Buka" dan navigasi keyboard, teks alternatif untuk konten bedah.
- **Akurasi konten:** nilai gizi dan klaim manfaat harus diverifikasi sebelum rilis publik; tandai yang belum.
- **Deployment:** build statis di shared hosting.

## 10. Kriteria penerimaan
- [ ] Loader berjalan sesuai progress asli dan tidak berkedip.
- [ ] Scroll terkunci di "Scroll to open", lalu terbuka setelah animasi buka selesai; tombol "Buka" berfungsi.
- [ ] Enam bagian makanan masing-masing punya fokus, bedah, label, dan panel teks yang sinkron dengan scroll (maju dan mundur).
- [ ] Mengganti `ompreng.json` mengubah teks dan angka tanpa edit kode.
- [ ] Semua mesh tampil halus, tidak kotak-kotak.
- [ ] Scene terang dan jelas di semua posisi scroll (tidak ada tampilan gelap), diperiksa lewat screenshot di scroll 0, 0.25, 0.5, 0.75, 1.
- [ ] Tidak ada layar yang terasa kosong: tiga lapisan (depan, tengah, belakang) terlihat, props dan elemen melayang hadir di tiap bagian.
- [ ] Saat bagian makanan terangkat, sekitarnya tetap terlihat jelas (tidak diredupkan).
- [ ] Lolos uji di Android menengah dan iPhone.
- [ ] Lighthouse mobile: Performance minimal 70, Accessibility minimal 90.
- [ ] Semua konten gizi publik sudah diverifikasi (atau diberi label contoh).

## 11. Risiko dan mitigasi
| Risiko | Mitigasi |
|---|---|
| Klaim gizi keliru atau menyesatkan | Flag `verified`, tinjau oleh ahli gizi, label "contoh" selama belum |
| Makanan 3D tidak terlihat meyakinkan | Bentuk sederhana tapi jelas, material hangat, uji di fase prototype |
| Scroll lock bermasalah di iOS | Uji awal di perangkat nyata, sediakan tombol "Buka" |
| Terlalu berat di HP | Satu GLB kecil, uap ringan, bayangan mati di mobile |
| Scene terasa kosong atau gelap | Aturan terang + padat di `STYLE.md` 7/7b, screenshot review tiap fase, props berlapis |
| Props terlalu banyak membuat berat | Instancing, props jauh disederhanakan, batas 70k segitiga, uji di HP sejak Fase 1b |
| Hasil Blender kotak-kotak | Aturan smooth + bevel di `CLAUDE.md`, cek di Fase 1 |

## 12. Milestone
1. **M1 Prototype:** ompreng + tutup + loader + animasi buka + satu bagian bedah.
2. **M2 Alpha:** enam bagian, ringkasan, konten placeholder.
3. **M3 Beta:** polish model, uap, optimasi mobile, konten diverifikasi.
4. **M4 Rilis:** deploy dan dokumentasi template.
