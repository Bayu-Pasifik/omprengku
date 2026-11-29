# STYLE — OmprengKu

## 1. Arah visual
**Terang, cerah, dan ramai.** Seperti meja dapur di pagi hari yang penuh bahan segar: cahaya terang merata, warna jernih, banyak objek pendukung di sekitar ompreng sehingga scene tidak pernah terasa kosong. Kesan: **segar, ceria, padat, hidup**.

Kata kunci: **terang, cerah, penuh, ceria, jelas**.

**Hindari (anti-pattern):** latar gelap, vignette berat, fog tebal, area kosong yang luas di sekitar objek utama, pencahayaan redup atau kontras rendah, warna kusam. Scene harus terbaca jelas bahkan di layar HP dengan kecerahan rendah.

## 2. Palet warna (`src/styles/tokens.css`)
| Token | Hex | Pemakaian |
|---|---|---|
| `--bg` | `#FFF4DC` | Latar utama (krem cerah) |
| `--sky` | `#CFEFFF` | Gradient atas latar, area langit/jendela |
| `--peach` | `#FFD9B8` | Meja, alas, permukaan hangat |
| `--mint` | `#CDEFD8` | Latar sekunder, daun, kartu sayur |
| `--ink` | `#2B2A33` | Teks utama |
| `--steel` | `#B9C2CA` | Ompreng stainless, garis |
| `--leaf` | `#4C9F5E` | Aksen utama (sayur), tombol |
| `--tomato` | `#E4572E` | Aksen hangat (protein), highlight |
| `--sun` | `#F6B93B` | Karbohidrat, badge |
| `--berry` | `#B5446E` | Buah |
| `--milk` | `#EAF2F8` | Susu, permukaan terang |

Aturan: latar selalu terang (luminansi tinggi), tidak ada area hitam atau abu gelap di scene; bayangan memakai warna `--peach`/ungu muda, bukan hitam. Tiap bagian makanan punya warna penanda sendiri (nasi `--sun`, protein `--tomato`, sayur `--leaf`, buah `--berry`, susu `--milk`). Satu warna dominan per layar. Kontras teks minimal 4.5:1.

## 3. Tipografi
- **Judul:** Fraunces atau Playfair Display, 600-700 (hangat, ada karakter)
- **Isi:** Inter, 400-500
- **Angka gizi:** Inter tabular-nums, 600
- Skala (rem): 0.875 / 1 / 1.25 / 1.75 / 2.75 / 4.5
- Judul bagian maksimal 3 kata. Paragraf maksimal 3 baris di mobile.
- Google Fonts dengan `font-display: swap`, fallback `Georgia`/`system-ui`.

## 4. Loader
- Latar `--bg`. Di tengah: tutup ompreng stainless (SVG atau model 3D ringan) dengan **ring progress** `--leaf` yang terisi mengitari tutup.
- Uap tipis naik dari celah tutup, semakin banyak saat progress mendekati 100%.
- Teks kecil: `Menyiapkan hidangan...` dan persentase monospace/tabular.
- Transisi keluar: tutup bergeser halus ke posisi di scene 3D (match cut) lalu fade.

## 5. Scroll to open
- Teks `SCROLL UNTUK MEMBUKA` huruf kapital kecil dengan letter-spacing lebar, berkedip halus (opacity 0.4-1, 2 s).
- Panah atau ikon mouse yang bergerak turun pelan. Tombol sekunder `Buka` (pill, `--leaf`).
- Ompreng berputar sangat pelan di posisi diam.

## 6. Layout dan komponen
- Scene 3D penuh layar (pinned). UI melayang, tidak menutupi ompreng.
- **Panel bagian:** kartu `--milk` 90%, radius 18 px, bayangan lembut, di kiri/kanan (desktop) atau bawah (mobile). Judul serif, 1-2 kalimat, 1-2 fakta.
- **Garis penunjuk (leader line):** garis tipis berwarna penanda bagian, dari objek ke label, tergambar dengan animasi `stroke-dashoffset`.
- **Badge "Contoh":** chip kecil `--sun` untuk nilai yang belum diverifikasi.
- **Progress rail:** titik berwarna per bagian di sisi layar, aktif membesar.
- **Tombol utama:** `--leaf`, teks `--bg`, radius pill, tinggi minimal 48 px.
- Padding horizontal 20 px (mobile), 56 px (desktop). Target sentuh minimal 44x44 px.

## 7. Gaya 3D
- Cahaya **terang**: `HemisphereLight` intensitas tinggi (sky `#FFFFFF`, ground `#FFE9C7`), key light hangat dari atas-kiri, fill light dari kanan, dan environment map terang (HDRI studio/dapur cerah atau `Environment preset="apartment"`). Tone mapping ACES dengan exposure 1.1-1.3. Tidak ada area yang jatuh ke hitam.
- Bayangan: lembut dan transparan (opacity 0.25-0.35) berwarna hangat, bukan hitam pekat.
- Ompreng: stainless dengan roughness sedang (0.35), sedikit pantulan. Makanan: roughness tinggi (0.7-0.9), warna cerah tapi natural.
- Uap: sprite putih transparan, naik pelan, fade-out.
- Semua mesh smooth shaded, ompreng diberi bevel kecil.
- Latar scene: gradient `--sky` ke `--bg`, dengan elemen dapur di belakang (jendela terang, rak dengan toples, tanaman). Tanpa fog berat; kalau ada, fog berwarna krem terang.

## 7b. Kepadatan scene (anti-hollow)
Aturan: di layar mana pun, **minimal 60-70% area terisi objek, warna, atau elemen dekoratif**, dan tidak ada ruang kosong lebih besar dari sekitar sepertiga layar.

Tiga lapisan kedalaman (parallax kecil mengikuti scroll/mouse):
1. **Depan (foreground):** daun, sendok, garpu, bumbu (cabai, bawang), tetesan, bergerak sedikit lebih cepat dan sedikit blur (depth of field ringan).
2. **Tengah (utama):** ompreng dan makanan, di atas meja berbahan kayu terang dengan taplak/alas berpola.
3. **Belakang (background):** dinding dapur terang, jendela, rak toples, tanaman pot, lampu gantung, rak piring.

Objek pendukung (props) yang disarankan: talenan, pisau dapur, mangkuk bahan mentah, keranjang buah dan sayur, botol minyak/susu, gelas, sendok-garpu, serbet kotak-kotak, panci kecil, tanaman, telur, wortel, tomat, jeruk. Ganti dan geser props tiap bagian agar sesuai tema (bagian sayur: banyak daun dan sayur segar di sekitar; bagian buah: keranjang dan potongan buah beterbangan).
- **Elemen melayang ringan:** serpihan daun, butir nasi, percikan jeruk, uap, kilau cahaya (sparkle) dengan gerakan ambient pelan.
- **Garis dan bentuk dekoratif 2D di UI:** lingkaran pastel, blob, bintang kecil di balik panel agar halaman tidak polos.
- Saat bagian terangkat, objek di sekitar tetap terlihat (tidak gelap/blur penuh); fokus ditunjukkan dengan scale, glow tipis, dan kamera, bukan dengan meredupkan sekitar.

## 8. Motion
- Easing: `power3.out` untuk masuk, `power2.inOut` untuk kamera dan buka tutup, `back.out(1.4)` untuk bagian yang terangkat (memberi kesan kenyal).
- Buka tutup: tutup terangkat dan miring 0.9-1.2 s, uap menyembur singkat.
- Bagian terangkat: naik 0.4 unit, berputar 20-30 derajat, label muncul dengan stagger 0.08 s.
- Angka gizi menghitung naik 0.6 s. Ambient: uap, ompreng bergoyang sangat halus.
- Maksimal 3 gerakan ambient aktif sekaligus.
- `prefers-reduced-motion`: ganti buka dengan fade, matikan putaran dan uap.

## 9. Nada tulisan (copywriting)
- Bahasa Indonesia ramah, jelas, tidak menggurui; kalimat pendek.
- Jelaskan manfaat dengan bahasa awam, hindari klaim berlebihan ("menyembuhkan", "pasti").
- Contoh judul: "Isi ompreng hari ini", "Nasi, tenaga untuk belajar", "Sayur, warna-warni vitamin".
- Angka selalu disertai satuan dan label jelas, dan bertanda "contoh" bila belum diverifikasi.
- Ajakan penutup: "Bagikan ke orang tua dan teman" atau "Tanya program kami".

## 10. Gaya kode
- TypeScript strict, komponen fungsional, hooks untuk scroll dan state alur.
- Penamaan: komponen `PascalCase`, hook `useXxx`, data `kebab-case.json`, konstanta `UPPER_SNAKE`.
- Warna hanya dari CSS variables `tokens.css`. Komentar hanya untuk "kenapa".
- Prettier + ESLint sebelum commit. Commit: `feat:`, `fix:`, `chore:`.
