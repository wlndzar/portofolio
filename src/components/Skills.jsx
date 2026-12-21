import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { SKILLS } from '../data/skills'

// Class ditulis lengkap supaya terbaca oleh Tailwind
const WARNA = {
  Bahasa: { chip: 'bg-hijau', garis: 'bg-hijau' },
  Framework: { chip: 'bg-biru', garis: 'bg-biru' },
  Desain: { chip: 'bg-jingga', garis: 'bg-jingga' },
}

function KartuSkill({ s, i }) {
  const ref = useRef(null)
  const tampil = useInView(ref, { once: true, amount: 0.4 })
  const [nilai, setNilai] = useState(0)
  const Ikon = s.ikon
  const warna = WARNA[s.kategori]

  useEffect(() => {
    if (!tampil) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setNilai(s.persen)
      return
    }
    const anim = animate(0, s.persen, {
      duration: 1.2,
      delay: i * 0.06,
      ease: 'easeOut',
      onUpdate: (v) => setNilai(Math.round(v)),
    })
    return () => anim.stop()
  }, [tampil, s.persen, i])

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: i * 0.06 }}
      className="flex flex-col rounded-[28px] border border-garis bg-white p-6 shadow-[0_20px_50px_rgba(20,20,20,0.06)]"
    >
      <div className="flex items-center justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-full ${warna.chip}`}>
          <Ikon size={22} aria-hidden="true" />
        </span>
        <span className="rounded-full bg-kertas px-3 py-1 text-xs text-abu">{s.kategori}</span>
      </div>

      <h3 className="mt-5 text-xl font-medium">{s.nama}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-abu">{s.info}</p>

      <div className="mt-6 flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-kertas"
          role="progressbar"
          aria-label={`Kemampuan ${s.nama}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={nilai}
        >
          <div className={`h-full rounded-full ${warna.garis}`} style={{ width: `${nilai}%` }} />
        </div>
        <span className="w-10 text-right text-sm font-medium tabular-nums">{nilai}%</span>
      </div>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <p className="text-sm text-abu">Skills</p>
      <h2 className="mt-2 max-w-xl font-serif text-[clamp(2rem,4vw,3rem)] leading-tight">
        Skill dan <em>alat kerjaku.</em>
      </h2>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s, i) => <KartuSkill key={s.nama} s={s} i={i} />)}
      </div>
    </section>
  )
}
