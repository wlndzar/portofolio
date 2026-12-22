import { useState } from 'react'

// Gambar hitam putih. Klik untuk warna asli, klik lagi untuk kembali.
export default function FotoHP({ src, alt, className = '', onGanti, ...rest }) {
  const [warna, setWarna] = useState(false)

  const ganti = () => {
    const baru = !warna
    setWarna(baru)
    onGanti?.(baru)
  }

  return (
    <img
      src={src}
      alt={alt}
      role="button"
      tabIndex={0}
      aria-pressed={warna}
      onClick={ganti}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          ganti()
        }
      }}
      onError={(e) => { e.currentTarget.style.display = 'none' }}
      className={`cursor-pointer transition-[filter] duration-700 ${warna ? 'grayscale-0 saturate-[1.2]' : 'grayscale'} ${className}`}
      {...rest}
    />
  )
}
