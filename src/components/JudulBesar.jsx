import { motion } from 'framer-motion'

// Judul raksasa serif, gaya sama seperti "ABOUT ME"
export default function JudulBesar({ children, ukuran = 'text-[clamp(3rem,14vw,12rem)]' }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
      className={`select-none text-balance px-4 text-center font-serif uppercase leading-[0.85] tracking-tight ${ukuran}`}
    >
      {children}
    </motion.h2>
  )
}
