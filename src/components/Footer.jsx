import { motion } from 'framer-motion'
import { FiMail, FiArrowUp } from 'react-icons/fi'
import { FaWhatsapp, FaGithub, FaLinkedinIn, FaInstagram, FaTwitter } from 'react-icons/fa'
import { KONTAK } from '../data/kontak'

const SOSIAL = [
  { kunci: 'github', nama: 'GitHub', ikon: FaGithub },
  { kunci: 'linkedin', nama: 'LinkedIn', ikon: FaLinkedinIn },
  { kunci: 'instagram', nama: 'Instagram', ikon: FaInstagram },
  { kunci: 'x', nama: 'X', ikon: FaTwitter },
]

function Tombol({ href, utama, ikon: Ikon, children }) {
  const dasar = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition'
  const gaya = utama ? 'bg-tinta text-white' : 'border border-garis bg-white'
  if (!href) {
    return <span aria-disabled="true" className={`${dasar} ${gaya} opacity-50`}><Ikon size={16} />{children}</span>
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${dasar} ${gaya} hover:-translate-y-0.5`}>
      <Ikon size={16} />{children}
    </a>
  )
}

export default function Footer() {
  const email = KONTAK.email && `mailto:${KONTAK.email}`
  const wa = KONTAK.whatsapp && `https://wa.me/${KONTAK.whatsapp}`
  const sosial = SOSIAL.filter((s) => KONTAK.sosial[s.kunci])

  return (
    <footer id="kontak" className="border-t border-garis px-6 pb-8 pt-24 md:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="mt-2 font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-tight">
          Yuk, ngobrol <em>bareng.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-abu">
          Kalau ingin menghubungi saya lebih lanjut atau sekadar mengobrol, silakan hubungi saya di sini.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Tombol href={email} utama ikon={FiMail}>Email saya</Tombol>
          <Tombol href={wa} ikon={FaWhatsapp}>WhatsApp</Tombol>
        </div>

        {sosial.length > 0 && (
          <ul className="mt-8 flex justify-center gap-3">
            {sosial.map(({ kunci, nama, ikon: Ikon }) => (
              <li key={kunci}>
                <a href={KONTAK.sosial[kunci]} target="_blank" rel="noreferrer" aria-label={nama} className="grid h-11 w-11 place-items-center rounded-full border border-garis bg-white transition hover:-translate-y-0.5">
                  <Ikon size={18} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </motion.div>

      <div className="mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-abu sm:flex-row">
        <p>© {new Date().getFullYear()} HSI Boarding School | {KONTAK.nama}</p>
        <a href="#home" className="inline-flex items-center gap-1 transition hover:text-tinta">
          Kembali ke atas <FiArrowUp size={14} />
        </a>
      </div>
    </footer>
  )
}
