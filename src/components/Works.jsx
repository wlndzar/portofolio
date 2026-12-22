import JudulBesar from './JudulBesar'
import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiPlus } from 'react-icons/fi'
import FotoHP from './FotoHP'
import { WORKS } from '../data/works'

const LABEL = {
  Karya: 'bg-jingga',
  Diniyah: 'bg-hijau',
  Tahfidz: 'bg-biru',
  'Segera hadir': 'bg-white',
}
const JARAK = 16 // sama dengan gap-4

export default function Works() {
  const jalur = useRef(null)
  const [aktif, setAktif] = useState(0)
  const [jeda, setJeda] = useState(false)

  const langkah = () => jalur.current.firstElementChild.offsetWidth + JARAK

  const geser = (arah) => {
    const el = jalur.current
    if (!el) return
    const maks = el.scrollWidth - el.clientWidth
    if (arah > 0 && el.scrollLeft >= maks - 4) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (arah < 0 && el.scrollLeft <= 4) el.scrollTo({ left: maks, behavior: 'smooth' })
    else el.scrollBy({ left: arah * langkah(), behavior: 'smooth' })
  }

  // Geser otomatis (mati jika pengguna memilih kurangi animasi)
  useEffect(() => {
    if (jeda || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => geser(1), 4500)
    return () => clearInterval(t)
  }, [jeda])

  const saatGulir = () => setAktif(Math.round(jalur.current.scrollLeft / langkah()))
  const keKartu = (i) => jalur.current.scrollTo({ left: i * langkah(), behavior: 'smooth' })

  return (
    <section id="works" className="py-24 md:py-32">
      <JudulBesar ukuran="text-[clamp(2.5rem,13vw,11rem)]">All Projects</JudulBesar>
      <div className="mx-auto mt-12 max-w-6xl px-6">
      <div className="flex justify-end gap-6">
        <div className="flex gap-2">
          <button onClick={() => geser(-1)} aria-label="Sebelumnya" className="grid h-11 w-11 place-items-center rounded-full border border-garis bg-white transition hover:-translate-y-0.5">
            <FiChevronLeft size={20} />
          </button>
          <button onClick={() => geser(1)} aria-label="Berikutnya" className="grid h-11 w-11 place-items-center rounded-full bg-tinta text-white transition hover:-translate-y-0.5">
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={jalur}
        onScroll={saatGulir}
        onMouseEnter={() => setJeda(true)}
        onMouseLeave={() => setJeda(false)}
        onFocus={() => setJeda(true)}
        onBlur={() => setJeda(false)}
        onTouchStart={() => setJeda(true)}
        onTouchEnd={() => setTimeout(() => setJeda(false), 3000)}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {WORKS.map((w, i) => (
          <article
            key={i}
            className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border border-garis bg-white sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
          >
            <div className="relative aspect-[4/3] bg-kertas">
              {w.kosong ? (
                <div className="grid h-full place-items-center text-abu"><FiPlus size={28} /></div>
              ) : (
                <>
                  <span className="absolute inset-0 grid place-items-center text-xs text-abu">Sampul</span>
                  <FotoHP src={w.gambar} alt={`Sampul ${w.judul}`} className="absolute inset-0 h-full w-full object-cover" />
                </>
              )}
              <span className={`pointer-events-none absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs ${LABEL[w.kategori]}`}>{w.kategori}</span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-medium">{w.judul}</h3>
              <p className="mt-1 flex-1 text-sm text-abu">{w.info}</p>
              {w.link ? (
                <a href={w.link} target="_blank" rel="noreferrer" className="mt-5 rounded-full bg-tinta px-5 py-2.5 text-center text-sm text-white transition hover:-translate-y-0.5">
                  {w.tombol}
                </a>
              ) : (
                <span aria-disabled="true" className="mt-5 rounded-full border border-garis px-5 py-2.5 text-center text-sm text-abu">
                  Segera hadir
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {WORKS.map((_, i) => (
          <button
            key={i}
            onClick={() => keKartu(i)}
            aria-label={`Ke kartu ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === aktif ? 'w-6 bg-tinta' : 'w-2 bg-garis'}`}
          />
        ))}
      </div>
    </div>
    </section>
  )
}
