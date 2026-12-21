# desain.md: Portofolio Muna Dzar Wildan Kautsar

Status: **siap dibuat**. Semua section sudah dibahas. Kode baru dibuat setelah pemilik bilang "mulai".

---

## 1. Ringkasan

- Portofolio satu halaman yang **terang, lega, dan editorial**, terinspirasi landing page "Mindly" (gambar referensi).
- Menampilkan tiga sisi: **programmer muda**, **santri (Diniyah)**, dan **penghafal Al-Qur'an (Tahfidz)**.
- **Interaktif**: foto dan kartu bergerak mengikuti kursor, animasi muncul saat scroll, teks judul mengetik sendiri.
- **Semua gambar hitam putih**, berubah ke warna asli saat diklik.
- **Responsif** untuk HP, tablet, dan laptop.
- Dibuat dengan **React (Vite) + Tailwind CSS**, supaya rapi dan terstruktur.

## 2. Karakter desain (dari referensi)

| Ciri di referensi | Diterapkan di portofolio |
|---|---|
| Latar putih tulang, banyak ruang kosong | Seluruh halaman terang, jarak antar section besar |
| Judul serif besar, baris kedua italic | Judul hero dua baris, baris kedua italic dan berganti sendiri |
| Foto orang di tengah, hitam putih | Foto pemilik sebagai background hero, hitam putih |
| Kartu kaca melayang di sekeliling foto | 3 sampai 4 kartu kaca di hero berisi ringkasan skill, karya, hafalan |
| Garis lengkung tipis penghubung kartu | Garis SVG tipis dari tengah ke tiap kartu |
| Badge bundar dengan teks melingkar | Badge putar kecil di kanan atas hero |
| Navigasi pil di tengah, tombol hitam di kanan | Sama persis, tombol "Hubungi saya" |
| Teks kecil di pojok bawah | Satu kalimat pendek pribadi di pojok hero |

Prinsip: **hero adalah bintang**. Section lain dibuat tenang dan rapi supaya hero tetap paling diingat.

## 3. Design tokens

### Warna

| Nama | Hex | Fungsi |
|---|---|---|
| `kertas` | `#F6F5F1` | Latar halaman |
| `putih` | `#FFFFFF` | Latar kartu |
| `tinta` | `#141414` | Teks utama, tombol utama |
| `abu` | `#6E6D68` | Teks pendukung |
| `garis` | `#E3E1DA` | Border dan pemisah tipis |
| `kaca` | `rgba(255,255,255,0.65)` | Kartu kaca (dengan blur) |
| `glow` | `#C4D2FF` | Cahaya lembut di tepi frame hero |
| `aksen-hijau` | `#CDEB8B` | Kategori Bahasa |
| `aksen-jingga` | `#F5AC7A` | Kategori Desain, label Karya |
| `aksen-biru` | `#A9C4FF` | Kategori Framework, label Tahfidz |

Warna aksen hanya untuk ikon kecil, garis progres, dan label. Tidak untuk blok besar.

Tidak ada tombol mode terang/gelap (tidak dipilih).

### Tipografi

- **Judul**: Instrument Serif (regular dan italic). Fallback: `Georgia, serif`.
- **Isi dan UI**: Geist. Fallback: `Inter, system-ui, sans-serif`.

| Elemen | Ukuran |
|---|---|
| Judul hero | `clamp(2.6rem, 7vw, 5.5rem)`, line-height 1.0 |
| Tulisan raksasa "ABOUT ME" | `clamp(4rem, 17vw, 15rem)`, serif |
| Judul section | `clamp(2rem, 4vw, 3rem)` |
| Judul kartu | 1.1rem, medium |
| Isi | 1rem, line-height 1.65, lebar baris maks 65 karakter |
| Label kecil | 0.8rem, huruf biasa (tanpa all caps) |

### Bentuk dan ruang

- Radius: kartu besar `28px`, kartu kecil `20px`, tombol dan nav pil penuh (`999px`).
- Jarak antar section: `clamp(4rem, 10vw, 8rem)`. Lebar konten maksimum `1120px`.
- Bayangan tunggal dan lembut: `0 20px 50px rgba(20,20,20,0.06)`.
- Kartu kaca: `backdrop-filter: blur(14px)`, border `1px` putih semi transparan.

### Tailwind v4 (di `src/index.css`)

```css
@import "tailwindcss";

@theme {
  --color-kertas: #F6F5F1;
  --color-tinta: #141414;
  --color-abu: #6E6D68;
  --color-garis: #E3E1DA;
  --color-glow: #C4D2FF;
  --color-hijau: #CDEB8B;
  --color-jingga: #F5AC7A;
  --color-biru: #A9C4FF;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-sans: "Geist", Inter, system-ui, sans-serif;
}
```

## 4. Perilaku global

### Gambar hitam putih, klik untuk warna asli

- Semua gambar (background Home, foto About, galeri, sampul kartu Works) tampil **hitam putih** secara default.
- **Klik** gambar: berubah pelan ke warna asli. **Klik lagi**: kembali hitam putih.
- Foto disimpan sekali dalam warna asli. Hitam putih diatur lewat CSS (`grayscale`), jadi tidak perlu edit foto satu-satu.
- Komponen `FotoHP` (nama sementara) dipakai ulang di semua section, memegang state "berwarna atau tidak".
- Tombol di dalam kartu tetap bekerja normal. Yang berubah hanya gambarnya.
- Bisa dipakai lewat keyboard (Tab lalu Enter) dan punya label yang jelas untuk pembaca layar.
- Di Home, klik area kosong hero ikut mewarnai foto background.

### Interaktif

1. **Parallax kursor** di hero: foto background bergerak pelan, kartu kaca bergerak sedikit lebih jauh, jadi ada kesan kedalaman.
2. **Animasi muncul saat scroll**: tiap section dan kartu muncul halus (fade dan naik sedikit) memakai framer-motion.
3. **Teks mengetik sendiri**: baris italic di judul hero berganti-ganti.
4. Hover: tombol dan kartu naik 2px, transisi 200ms.
5. Hormati `prefers-reduced-motion`: semua animasi dan geser otomatis dimatikan.

## 5. Struktur halaman

Urutan menu: **Home, About, Galeri, Skills, Works, Kontak**.

### Navbar

Logo "Dzar." di kiri, menu di tengah dalam kapsul putih, tombol hitam "Hubungi saya" di kanan. Menempel di atas saat scroll. Di HP menjadi tombol buka-tutup yang membuka panel penuh.

### Home

- **Background**: foto pemilik, hitam putih, ditutup lapisan putih tipis agar tulisan tetap terbaca. Disarankan foto yang punya ruang kosong di sekitar subjek.
- **Judul** (draf, bisa diganti):
  - Baris 1 (tegak): "Membangun web"
  - Baris 2 (italic, mengetik dan berganti): "yang rapi." / "yang bermanfaat." / "yang bikin senyum."
- Paragraf perkenalan satu sampai dua kalimat.
- Tombol: "Lihat karya" (hitam) dan "Tentang saya" (putih).
- **Kartu kaca melayang** (ikut gerak kursor):
  - "Web developer. HTML, CSS, Python"
  - "Karya terbaru. SIPUSTAKA"
  - "Hafalan. Juz 29 dan 30"
  - "Ringkasan kitab. 3 kitab"
- Garis lengkung tipis dari tengah ke kartu, badge putar di kanan atas, stat mini di kiri bawah, kalimat pendek pribadi di kanan bawah.
- Ikon sosial (GitHub, LinkedIn, Instagram, X) dipindah ke footer agar hero bersih.

### About

- Tulisan **"ABOUT ME"** raksasa, serif, memenuhi lebar layar (sama gaya dengan Home).
- **4 sampai 6 foto** kecil di depan tulisan, sedikit miring dan saling menumpuk (seperti referensi deretan foto di depan tulisan besar).
- Hover: foto terangkat dan menjadi lurus. Saat scroll: foto muncul satu per satu.
- Di bawahnya: foto di jendela (yang sudah ada) dan teks perkenalan dari versi lama, dipadatkan jadi dua paragraf.
- HP: deretan foto bisa digeser ke samping.

### Galeri

- Kolase **6 foto** berukuran campur, dirapatkan dengan jarak tipis (seperti gambar contoh):
  - 2 persegi panjang lebar
  - 2 persegi
  - 2 persegi panjang tegak
- Muncul pelan saat scroll, membesar sedikit saat hover.
- Laptop: grid 4 kolom. HP: 2 kolom dengan ukuran campur tetap terjaga.

### Skills

9 kartu putih, grid 3 kolom di laptop, 2 di tablet, 1 di HP. Tiap kartu: ikon, nama, satu kalimat singkat, **garis progres** dengan angka persen.

| Kategori | Skill | Persen |
|---|---|---|
| Bahasa | HTML | 90 |
| Bahasa | CSS | 85 |
| Bahasa | Python | 75 |
| Bahasa | JavaScript | 50 |
| Framework | Tailwind | 80 |
| Framework | React | 45 |
| Framework | Django | 25 |
| Desain | Canva | 90 |
| Desain | Figma | 20 |

- Garis terisi pelan dari kiri ke kanan saat section muncul di layar, angka ikut naik dari 0.
- Warna garis mengikuti kategori (hijau, biru, jingga), lembut sehingga yang rendah tidak terlihat "kosong".
- Tinggi semua kartu sama.

### Works (gabungan Karya, Diniyah, Tahfidz)

**12 kartu** dalam carousel:

| Kategori | Kartu |
|---|---|
| Karya (4) | Kumpulan Tugas Poster, Kumpulan Tugas IT, My Task on My Day, SIPUSTAKA |
| Diniyah (3) | Kitab Nabiyyuna, Kitab Aqidatuna, Kitab Fathul Ali (label "Syarah") |
| Tahfidz (2) | Juz 30 (An-Nas sampai An-Naba), Juz 29 (Al-Mulk sampai Al-Mursalat), tombol "Tonton video" |
| Slot kosong (3) | "Segera hadir", ikon plus, tombol nonaktif. Diisi sendiri oleh pemilik nanti |

Perilaku carousel:

- **Geser otomatis** pelan tiap beberapa detik, berhenti saat kursor di atasnya atau layar disentuh.
- **Tombol panah** kiri dan kanan, plus titik penanda posisi.
- **Swipe** dengan jari di HP.
- Kartu terlihat: 3 di laptop, 2 di tablet, 1 di HP. Berputar (loop).
- Label kecil di tiap kartu: *Karya*, *Diniyah*, *Tahfidz*.
- Setiap kartu wajib punya gambar sampul (hitam putih, klik untuk warna).
- Geser otomatis mati jika pengguna memilih "kurangi animasi".
- Semua isi kartu disimpan di satu file data, `src/data/works.js`. Mengisi 3 slot kosong cukup mengganti judul, kategori, gambar, dan link di file itu.

### Kontak (footer)

Nama, satu kalimat ajakan, tombol Email (hitam) dan WhatsApp (putih), ikon sosial, baris hak cipta kecil.

## 6. Responsif dan aksesibilitas

- Titik patah: 1024px dan 640px.
- HP: kartu kaca hero turun jadi deretan di bawah foto, garis penghubung disembunyikan, efek kursor diganti kartu yang melayang pelan sendiri.
- Kontras teks minimal 4.5:1, fokus keyboard terlihat jelas, semua gambar punya teks alt yang bermakna.

## 7. Teknis

### Persiapan

- Node.js (LTS terbaru), VS Code, Git dan akun GitHub (disarankan).

### Setup

```
npm create vite@latest portofolio -- --template react
cd portofolio
npm install
npm install tailwindcss @tailwindcss/vite
npm install framer-motion react-icons
npm run dev
```

`vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### Struktur folder

```
src/
  assets/         foto-foto
  components/     Navbar, Hero, About, Gallery, Skills, Works, Footer, FotoHP
  data/           works.js, skills.js, gallery.js
  App.jsx
  main.jsx
  index.css
```

### Library

- **framer-motion**: animasi muncul saat scroll, parallax kursor, carousel.
- **react-icons**: ikon sosial dan ikon kecil.
- Efek mengetik ditulis sendiri, tanpa library.

### Gambar

WebP, lebar maksimum 1600px, `loading="lazy"` kecuali foto hero.

### Deploy

`npm run build`, lalu unggah ke Vercel, Netlify, atau GitHub Pages.

## 8. Masalah di versi lama yang diperbaiki

1. Foto di hero gagal tampil (hanya teks alt terlihat). Diganti foto background yang pasti termuat.
2. Kalimat "Aku adalah" menggantung. Diganti judul dua baris yang selesai.
3. Gambar sampul di Works, Diniyah, dan Tahfidz banyak yang kosong. Semua kartu wajib bergambar.
4. Tinggi kartu Skills tidak sama. Disamakan.
5. Label kecil huruf kapital berjarak lebar. Diganti huruf biasa.
6. Diniyah dan Tahfidz yang terpisah digabung ke Works agar halaman lebih ringkas.

## 9. Yang masih perlu dari pemilik

1. Foto background Home (disarankan punya ruang kosong di sekitar subjek).
2. 4 sampai 6 foto untuk About dan 6 foto untuk Galeri.
3. Gambar sampul untuk kartu Works yang masih kosong.
4. Link Email, WhatsApp, dan akun sosial.
5. Isi 3 slot kosong di Works (nanti, lewat `src/data/works.js`).
6. Konfirmasi kata-kata judul hero (baris italic yang berganti).

## 10. Langkah berikutnya

1. Pemilik mengecek dokumen ini.
2. Jika sudah sesuai, pemilik bilang "mulai".
3. Kode dibuat per bagian dalam project React, lalu dijalankan dan diuji bersama.
