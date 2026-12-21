import { useEffect, useState } from 'react'

// Teks mengetik, menghapus, lalu berganti ke kata berikutnya.
export default function useMengetik(kata, { ketik = 90, hapus = 45, jeda = 1600 } = {}) {
  const [i, setI] = useState(0)
  const [teks, setTeks] = useState('')
  const [menghapus, setMenghapus] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTeks(kata[0])
      return
    }
    const penuh = kata[i]
    let t
    if (!menghapus && teks === penuh) {
      t = setTimeout(() => setMenghapus(true), jeda)
    } else if (menghapus && teks === '') {
      setMenghapus(false)
      setI((i + 1) % kata.length)
    } else {
      t = setTimeout(
        () => setTeks(penuh.slice(0, teks.length + (menghapus ? -1 : 1))),
        menghapus ? hapus : ketik,
      )
    }
    return () => clearTimeout(t)
  }, [teks, menghapus, i, kata, ketik, hapus, jeda])

  return teks
}
