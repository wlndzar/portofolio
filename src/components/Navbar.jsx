import { useState } from 'react'

const menu = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Galeri', '#galeri'],
  ['Skills', '#skills'],
  ['Works', '#works'],
]

export default function Navbar() {
  const [buka, setBuka] = useState(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <a href="#home" className="font-serif text-3xl">Dzar.</a>

        <nav className="kaca hidden rounded-full p-1 md:flex" aria-label="Menu utama">
          {menu.map(([nama, href]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 text-sm text-abu transition hover:bg-white hover:text-tinta">
              {nama}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#kontak" className="rounded-full bg-tinta px-5 py-2.5 text-sm text-white transition hover:-translate-y-0.5">
            Hubungi saya
          </a>
          <button
            onClick={() => setBuka(!buka)}
            aria-expanded={buka}
            className="kaca rounded-full px-4 py-2.5 text-sm md:hidden"
          >
            {buka ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {buka && (
        <nav className="kaca mx-auto mt-3 flex max-w-6xl flex-col rounded-3xl p-3 md:hidden" aria-label="Menu HP">
          {menu.map(([nama, href]) => (
            <a key={href} href={href} onClick={() => setBuka(false)} className="rounded-2xl px-4 py-3 text-abu hover:bg-white hover:text-tinta">
              {nama}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
