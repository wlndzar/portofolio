import { motion } from 'framer-motion'
import FotoHP from './FotoHP'

// Foto miring di depan tulisan: ganti file di public/foto/about-1.jpg sampai about-5.jpg
const FOTO = [
  { n: 1, rotasi: -7, atas: 'mt-4' },
  { n: 2, rotasi: 4, atas: 'mt-0' },
  { n: 3, rotasi: -3, atas: 'mt-6' },
  { n: 4, rotasi: 6, atas: 'mt-2' },
  { n: 5, rotasi: -5, atas: 'mt-5' },
]

const FAKTA = [
  ['Sekolah', 'HSI Boarding School'],
  ['Minat', 'Pengembangan web'],
  ['Editor', 'Visual Studio Code'],
]

export default function About() {
  return (
    <section id="about" className="overflow-hidden py-24 md:py-32">
      {/* Tulisan raksasa */}
      <h2 className="select-none text-center font-serif text-[clamp(4rem,17vw,15rem)] uppercase leading-[0.85] tracking-tight">
        About me
      </h2>

      {/* Foto miring bertumpuk di depan tulisan */}
      <div className="relative z-10 -mt-[3vw] flex snap-x overflow-x-auto px-6 py-8 md:-mt-[5vw] md:justify-center md:overflow-visible">
        {FOTO.map((f, i) => (
          <motion.div
            key={f.n}
            initial={{ opacity: 0, y: 40, rotate: f.rotasi }}
            whileInView={{ opacity: 1, y: 0, rotate: f.rotasi }}
            whileHover={{ rotate: 0, y: -14, scale: 1.06, zIndex: 20 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`relative aspect-[3/4] w-36 shrink-0 snap-center overflow-hidden rounded-2xl border border-white bg-white shadow-[0_20px_50px_rgba(20,20,20,0.12)] sm:w-44 md:w-[16vw] md:max-w-[240px] ${f.atas} -ml-3 first:ml-0 md:-ml-6`}
          >
            <span className="absolute inset-0 grid place-items-center text-xs text-abu">Foto {f.n}</span>
            <FotoHP src={`/foto/about-${f.n}.jpg`} alt={`Foto kegiatan ${f.n}`} className="absolute inset-0 h-full w-full object-cover" />
          </motion.div>
        ))}
      </div>

      {/* Foto jendela + perkenalan */}
      <div className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_rgba(20,20,20,0.06)]"
        >
          <span className="absolute inset-0 grid place-items-center text-xs text-abu">Foto jendela</span>
          <FotoHP src="/foto/jendela.jpg" alt="Muna Dzar Wildan Kautsar di dekat jendela" className="absolute inset-0 h-full w-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-sm text-abu">Tentang saya</p>
          <h3 className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight">
            Programmer muda dari <em>Indonesia.</em>
          </h3>
          <p className="mt-6 max-w-[65ch] leading-relaxed text-abu">
            Nama saya Muna Dzar Wildan Kautsar. Saya punya minat besar di pengembangan web, terutama HTML dan CSS, dan memakai Visual Studio Code sebagai editor utama untuk menulis dan mengelola kode.
          </p>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-abu">
            Saya terus belajar dan mengembangkan kemampuan di bidang teknologi untuk menciptakan solusi digital yang bermanfaat.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FAKTA.map(([judul, isi]) => (
              <div key={judul} className="rounded-[20px] border border-garis bg-white p-4">
                <dt className="text-sm text-abu">{judul}</dt>
                <dd className="mt-1 text-sm font-medium">{isi}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
