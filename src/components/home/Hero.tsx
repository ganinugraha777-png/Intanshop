'use client' // <==== INI YANG WAJIB DITAMBAHKAN!

// ... sisa kode


import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-transparent to-primary"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <h1 className="text-[clamp(2rem,5vw,4rem)] font-bold text-ivory leading-tight mb-6">
          Temukan Produk yang Tepat.
          <span className="block text-gold mt-2">Dengan Cara yang Lebih Cerdas.</span>
        </h1>
        <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Jelajahi ribuan pilihan produk dari berbagai kategori. Temukan yang kamu butuhkan dalam satu pengalaman belanja yang lebih mudah.
        </p>
        <button className="px-8 py-4 bg-gold text-primary font-semibold rounded-xl hover:bg-gold/90 transition-all glow">
          Jelajahi Produk
        </button>
      </motion.div>
    </section>
  )
}
