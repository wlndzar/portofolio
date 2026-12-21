import { FaHtml5, FaCss3Alt, FaPython, FaJs, FaReact, FaFigma, FaPalette } from 'react-icons/fa'
import { SiDjango, SiTailwindcss } from 'react-icons/si'

// Ubah persen atau tambah skill di sini saja.
export const SKILLS = [
  { nama: 'HTML', kategori: 'Bahasa', persen: 90, ikon: FaHtml5, info: 'Kerangka dasar setiap halaman web.' },
  { nama: 'CSS', kategori: 'Bahasa', persen: 85, ikon: FaCss3Alt, info: 'Mengatur tampilan agar rapi dan menarik.' },
  { nama: 'Python', kategori: 'Bahasa', persen: 75, ikon: FaPython, info: 'Bahasa serbaguna untuk logika dan backend.' },
  { nama: 'JavaScript', kategori: 'Bahasa', persen: 50, ikon: FaJs, info: 'Membuat halaman web jadi interaktif.' },
  { nama: 'Tailwind', kategori: 'Framework', persen: 80, ikon: SiTailwindcss, info: 'Menata tampilan cepat dengan kelas utilitas.' },
  { nama: 'React', kategori: 'Framework', persen: 45, ikon: FaReact, info: 'Menyusun tampilan dari komponen yang rapi.' },
  { nama: 'Django', kategori: 'Framework', persen: 25, ikon: SiDjango, info: 'Framework Python untuk membangun web.' },
  { nama: 'Canva', kategori: 'Desain', persen: 90, ikon: FaPalette, info: 'Mendesain poster dan materi visual.' },
  { nama: 'Figma', kategori: 'Desain', persen: 20, ikon: FaFigma, info: 'Merancang tampilan sebelum dikoding.' },
]
