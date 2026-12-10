'use client'

export default function Hero() {
  return (
    <section className="px-6 py-16 md:py-24 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6 text-[#F5F1E8]">
        Temukan Produk yang Tepat.
        <br />
        Dengan Cara yang Lebih Cerdas.
      </h1>
      <p className="text-[#A4ACBA] text-base md:text-lg mb-8 max-w-2xl">
        Jelajahi ribuan pilihan produk dari berbagai kategori. Temukan yang kamu butuhkan dalam satu pengalaman belanja yang lebih mudah.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <a href="#" className="bg-[#D8B879] text-[#080B12] px-8 py-3 rounded-full font-semibold text-center hover:opacity-90 transition">
          Jelajahi Produk
        </a>
        <a href="#" className="border border-[#D8B879] text-[#D8B879] px-8 py-3 rounded-full font-semibold text-center hover:bg-[#D8B879] hover:text-[#080B12] transition">
          Cari Kategori
        </a>
      </div>
    </section>
  )
}
