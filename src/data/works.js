// Isi atau ubah kartu di sini saja.
// link kosong ('') = tombol tampil "Segera hadir" dan nonaktif.
// Gambar sampul: taruh di public/foto/ sesuai nama di bawah.
// Mengisi slot kosong: ganti objek { ...KOSONG } dengan karya/hafalan baru.

const KOSONG = { kategori: 'Segera hadir', judul: 'Segera hadir', info: 'Slot ini akan diisi karya baru.', kosong: true }

export const WORKS = [
  // Karya
  { kategori: 'Karya', judul: 'Kumpulan Tugas Poster', info: 'Desain grafis • Kreatif', gambar: '/foto/karya-1.jpg', link: 'https://drive.google.com/drive/folders/1iPHczdAMqw01vEEs7KXb-wbmLjLu4-To', tombol: 'Lihat karya' },
  { kategori: 'Karya', judul: 'Kumpulan Tugas IT', info: 'Teknologi • Praktikum', gambar: '/foto/karya-2.jpg', link: 'https://github.com/repos', tombol: 'Lihat karya' },
  { kategori: 'Karya', judul: 'Kumpulan Tugas Bhs Inggris', info: 'Daily Productivity', gambar: '/foto/karya-3.jpg', link: 'https://drive.google.com/drive/folders/1Nq6iTUszjgGNEgGLu88zpYJeyHRelbJ5', tombol: 'Lihat karya' },
  { kategori: 'Karya', judul: 'SIPUSTAKA', info: 'Sistem Informasi Perpustakaan', gambar: '/foto/karya-4.jpg', link: 'https://danodano.pythonanywhere.com/', tombol: 'Lihat karya' },
  { kategori: 'Karya', judul: 'NEO RECIPES', info: "Sistem Buku Resep Pribadi", gambar: '/foto/karya-5.jpg', link: 'https://neo-recipes-e24ejdbyz-dzar.vercel.app/', tombol: 'Lihat Karya' },
  { kategori: 'Karya', judul: 'STUDY PLANNER', info: "Sistem Rencana Siswa", gambar: '/foto/karya-6.jpg', link: 'https://study-planner-3jmvhjpbb-dzar.vercel.app/', tombol: 'Lihat Karya' },
  // Diniyah
  { kategori: 'Diniyah', judul: 'Kitab Nabiyyuna', info: 'Syarah • Ringkasan Kitab Nabiyyuna', gambar: '/foto/kitab-1.jpg', link: 'https://docs.google.com/document/d/1T-ICIkaRVpUKv4hJi8i3gqFD_Iox2v3jHdYZcInwYDI/edit?usp=drivesdk', tombol: 'Baca ringkasan' },
  { kategori: 'Diniyah', judul: 'Kitab Aqidatuna', info: 'Syarah • Ringkasan Kitab Aqidatuna', gambar: '/foto/kitab-2.jpg', link: 'https://docs.google.com/document/d/1JXerB_PC3S9ZCEu3zFQ3PBA5oS5n11d9WM8awbAGzhQ/edit?usp=drivesdk', tombol: 'Baca ringkasan' },
  { kategori: 'Diniyah', judul: 'Kitab Fathul Ali', info: 'Syarah • Ringkasan Kitab Fathul Ali', gambar: '/foto/kitab-3.jpg', link: 'https://docs.google.com/document/d/1ZpPYCNFgE2jKc4qWobeNB_w7OUnrgqZ14YcSXeNhVg8/edit?usp=drivesdk', tombol: 'Baca ringkasan' },
  { kategori: 'Diniyah', judul: 'Kitab Al Qaidah Samiriyah', info: "Tasmi' • Video tasmi' kitab Qaidah Samiriyah", gambar: '/foto/kitab-4.jpg', link: '', tombol: 'Tonton video' },
  // Slot kosong (isi sendiri nanti)
  { ...KOSONG },
  { ...KOSONG },
]
