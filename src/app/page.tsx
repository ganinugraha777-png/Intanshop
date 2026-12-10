'use client'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F1E8] font-sans">
      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
          Temukan Produk yang Tepat.
          <br />
          Dengan Cara yang Lebih Cerdas.
        </h1>
        <p className="text-[#A4ACBA] text-base md:text-lg mb-8 max-w-2xl">
          Jelajahi ribuan pilihan produk dari berbagai kategori. Temukan yang kamu butuhkan dalam satu pengalaman belanja yang lebih mudah.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="#"
            className="bg-[#D8B879] text-[#080B12] px-8 py-3 rounded-full font-semibold text-center hover:opacity-90 transition"
          >
            Jelajahi Produk
          </Link>
          <Link
            href="#"
            className="border border-[#D8B879] text-[#D8B879] px-8 py-3 rounded-full font-semibold text-center hover:bg-[#D8B879] hover:text-[#080B12] transition"
          >
            Cari Kategori
          </Link>
        </div>
      </section>

      {/* Kategori */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Jelajahi Kategori</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { name: 'Fashion Pria', count: '24 Produk' },
            { name: 'Fashion Wanita', count: '36 Produk' },
            { name: 'Sepatu', count: '18 Produk' },
            { name: 'Elektronik', count: '22 Produk' },
            { name: 'Gadget', count: '15 Produk' },
            { name: 'Aksesoris', count: '28 Produk' },
            { name: 'Kecantikan', count: '31 Produk' },
            { name: 'Rumah Tangga', count: '19 Produk' },
          ].map((category) => (
            <div
              key={category.name}
              className="bg-[#182131] p-6 rounded-xl border border-transparent hover:border-[#D8B879]/50 transition cursor-pointer"
            >
              <h3 className="text-lg font-semibold mb-2">{category.name}</h3>
              <p className="text-sm text-[#A4ACBA]">{category.count}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
