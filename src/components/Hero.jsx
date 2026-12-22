import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiCode, FiStar, FiBookOpen, FiBook } from 'react-icons/fi'
import FotoHP from './FotoHP'
import useMengetik from '../hooks/useMengetik'

// Kata setelah "Aku adalah ..." (ganti sesukamu)
const KATA = ['programmer muda.', 'santri.', "penghafal Al-Qur'an.", 'selalu belajar.']

const KARTU = [
  { ikon: FiCode, warna: 'bg-hijau', judul: 'Web developer', isi: 'HTML, CSS, Python', pos: 'md:top-[24%] md:left-[5%]', depth: 70 },
  { ikon: FiStar, warna: 'bg-jingga', judul: 'Karya', isi: 'SIPUSTAKA', pos: 'md:top-[30%] md:right-[6%]', depth: -55 },
  { ikon: FiBookOpen, warna: 'bg-biru', judul: 'Karya Terbaru', isi: 'Study Planner', pos: 'md:bottom-[20%] md:left-[9%]', depth: -40 },
  { ikon: FiBook, warna: 'bg-hijau', judul: 'Karya Terbaru', isi: 'Neo Recipes', pos: 'md:bottom-[15%] md:right-[8%]', depth: 60 },
]

// Garis lengkung tipis dari tengah ke tiap kartu (hanya di laptop)
const GARIS = [
  'M50 50 C 38 38, 28 30, 14 31',
  'M50 50 C 62 40, 74 36, 88 37',
  'M50 50 C 40 62, 28 74, 17 73',
  'M50 50 C 62 62, 74 80, 86 78',
]

function Kartu({ k, mx, my, i }) {
  const x = useTransform(mx, (v) => v * k.depth)
  const y = useTransform(my, (v) => v * k.depth)
  const Ikon = k.ikon

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 + i * 0.15, duration: 0.7 }}
      className={`kaca relative z-10 w-full rounded-[20px] p-4 text-left md:absolute md:w-48 ${k.pos}`}
    >
      <div className="animate-[melayang_6s_ease-in-out_infinite]" style={{ animationDelay: `${i * -1.5}s` }}>
        <span className={`mb-3 grid h-8 w-8 place-items-center rounded-full ${k.warna}`}>
          <Ikon size={16} />
        </span>
        <p className="text-sm font-medium">{k.judul}</p>
        <p className="text-sm text-abu">{k.isi}</p>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const [warna, setWarna] = useState(false)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const mx = useSpring(rx, { stiffness: 60, damping: 18 })
  const my = useSpring(ry, { stiffness: 60, damping: 18 })
  const bgX = useTransform(mx, (v) => v * -30)
  const bgY = useTransform(my, (v) => v * -30)
  const teks = useMengetik(KATA)

  const gerak = (e) => {
    rx.set(e.clientX / window.innerWidth - 0.5)
    ry.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section
      id="home"
      onMouseMove={gerak}
      onMouseLeave={() => { rx.set(0); ry.set(0) }}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#ffffff,#E9E7E0)]"
    >
      {/* Foto background: public/foto/hero.jpg */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-10">
        <FotoHP src="/foto/hero.jpg" alt="Foto Muna Dzar Wildan Kautsar" onGanti={setWarna} className="h-full w-full object-cover" />
      </motion.div>
      <div className={`pointer-events-none absolute inset-0 bg-kertas transition-opacity duration-700 ${warna ? 'opacity-[0.15]' : 'opacity-75'}`} />

      {/* Garis lengkung penghubung kartu */}
      <svg
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full text-abu/40 md:block [mask-image:radial-gradient(ellipse_at_center,transparent_22%,black_60%)]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {GARIS.map((d) => (
          <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      {/* Badge putar */}
      <div className="pointer-events-none absolute right-6 top-28 z-10 hidden h-28 w-28 sm:block md:right-16">
        <svg viewBox="0 0 100 100" className="h-full w-full animate-[putar_18s_linear_infinite] text-abu" aria-hidden="true">
          <defs>
            <path id="lingkar" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text fontSize="8" letterSpacing="1" fill="currentColor">
            <textPath href="#lingkar">terbuka untuk proyek • terbuka untuk proyek • </textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center text-xl">✦</span>
      </div>

      {/* Teks utama */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-6 pb-10 pt-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[clamp(2.4rem,6.5vw,5rem)] leading-[1.02] tracking-tight"
        >
          Halo, namaku <span className="block">Muna Dzar Wildan Kautsar</span>
        </motion.h1>
        <p className="mt-5 min-h-[1.3em] font-serif text-[clamp(1.5rem,3.5vw,2.5rem)] italic text-abu">
          Aku adalah {teks}
          <span className="ml-1 inline-block h-[0.8em] w-[2px] animate-pulse bg-tinta align-middle" />
        </p>
        <p className="mx-auto mt-6 max-w-md text-abu">
          Programmer muda dari Indonesia yang suka merapikan ide menjadi tampilan web yang nyaman dipakai.
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
          <a href="#works" className="rounded-full bg-tinta px-6 py-3 text-sm text-white transition hover:-translate-y-0.5">Lihat karya</a>
          <a href="#about" className="rounded-full border border-garis bg-white px-6 py-3 text-sm transition hover:-translate-y-0.5">Tentang saya</a>
        </div>
      </div>

      {/* Kartu kaca: melayang di laptop, deretan di HP */}
      <div className="relative z-10 grid w-full max-w-md grid-cols-2 gap-3 px-6 pb-16 md:contents">
        {KARTU.map((k, i) => <Kartu key={k.judul} k={k} mx={mx} my={my} i={i} />)}
      </div>

    </section>
  )
}
