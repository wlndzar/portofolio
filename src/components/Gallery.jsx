import { motion } from 'framer-motion'
import FotoHP from './FotoHP'

// Kolase 6 foto: taruh fotomu di public/foto/galeri-1.jpg sampai galeri-6.jpg
// Urutan di bawah mengikuti susunan di HP. Di laptop tiap kotak punya posisi tetap.
const FOTO = [
  { n: 1, bentuk: 'persegi panjang lebar', kelas: 'col-span-2 md:col-start-2 md:row-start-1' },
  { n: 2, bentuk: 'persegi panjang tegak', kelas: 'row-span-2 md:col-start-1 md:row-start-1' },
  { n: 3, bentuk: 'persegi', kelas: 'md:col-start-4 md:row-start-1' },
  { n: 4, bentuk: 'persegi', kelas: 'md:col-start-2 md:row-start-2' },
  { n: 5, bentuk: 'persegi panjang tegak', kelas: 'row-span-2 md:col-start-5 md:row-start-1' },
  { n: 6, bentuk: 'persegi panjang lebar', kelas: 'row-span-2 md:row-span-1 md:col-span-2 md:col-start-3 md:row-start-2' },
]

export default function Gallery() {
  return (
    <section id="galeri" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <p className="text-sm text-abu">Galeri</p>
      <h2 className="mt-2 max-w-xl font-serif text-[clamp(2rem,4vw,3rem)] leading-tight">
        Sedikit cerita <em>lewat foto.</em>
      </h2>

      <div className="mt-10 grid auto-rows-[clamp(130px,38vw,200px)] grid-cols-2 gap-2 md:auto-rows-[clamp(150px,17vw,230px)] md:grid-cols-5">
        {FOTO.map((f, i) => (
          <motion.div
            key={f.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`relative overflow-hidden rounded-[20px] bg-white shadow-[0_20px_50px_rgba(20,20,20,0.06)] ${f.kelas}`}
          >
            <span className="absolute inset-0 grid place-items-center text-xs text-abu">Foto {f.n}</span>
            <FotoHP
              src={`/foto/galeri-${f.n}.jpg`}
              alt={`Foto galeri ${f.n} (${f.bentuk})`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
