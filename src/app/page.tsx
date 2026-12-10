'use client'
import { useState } from 'react'
import { Menu, X, Search, Heart, ChevronRight, Star, Truck, Shield, RefreshCw } from 'lucide-react'

const categories = [
  { id: 1, name: 'Fashion Pria', count: 24 },
  { id: 2, name: 'Fashion Wanita', count: 36 },
  { id: 3, name: 'Sepatu', count: 18 },
  { id: 4, name: 'Elektronik', count: 22 },
  { id: 5, name: 'Gadget', count: 15 },
  { id: 6, name: 'Aksesoris', count: 28 },
  { id: 7, name: 'Kecantikan', count: 31 },
  { id: 8, name: 'Rumah Tangga', count: 42 },
]

const featuredProducts = [
  { id: 1, name: 'Kaos Polos Premium', price: 'Rp 45.000', category: 'Fashion Pria', rating: 4.8 },
  { id: 2, name: 'Hoodie Minimalis', price: 'Rp 89.000', category: 'Fashion Pria', rating: 4.6 },
  { id: 3, name: 'Sneakers Casual', price: 'Rp 195.000', category: 'Sepatu', rating: 4.9 },
  { id: 4, name: 'Headset Bluetooth', price: 'Rp 125.000', category: 'Gadget', rating: 4.7 },
  { id: 5, name: 'Lampu Kamar Estetik', price: 'Rp 35.000', category: 'Rumah Tangga', rating: 4.5 },
  { id: 6, name: 'Skincare Set Harian', price: 'Rp 78.000', category: 'Kecantikan', rating: 4.8 },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#080B12] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#182131]/70 backdrop-blur-lg border-b border-[#182131]/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-[#F5F1E8] tracking-wider">INTAN<span className="text-[#D8B879]">SHOP</span></div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-white hover:text-[#D8B879]">Home</a>
              <a href="#" className="text-[#A4ACBA] hover:text-[#D8B879]">Kategori</a>
              <a href="#" className="text-[#A4ACBA] hover:text-[#D8B879]">Produk</a>
              <a href="#" className="text-[#A4ACBA] hover:text-[#D8B879]">Tentang</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="p-2 text-[#A4ACBA]"><Search size={20} /></button>
              <button className="p-2 text-[#A4ACBA]"><Heart size={20} /></button>
              <button className="md:hidden p-2 text-[#A4ACBA]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-[#182131] pt-4">
              <nav className="flex flex-col gap-4">
                <a href="#" className="text-white py-2">Home</a>
                <a href="#" className="text-[#A4ACBA] py-2">Kategori</a>
                <a href="#" className="text-[#A4ACBA] py-2">Produk</a>
                <a href="#" className="text-[#A4ACBA] py-2">Tentang</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="min-h-[85vh] flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[#F5F1E8] mb-6">
              Temukan Produk yang Tepat.
              <span className="block text-[#D8B879] mt-2">Dengan Cara yang Lebih Cerdas.</span>
            </h1>
            <p className="text-[#A4ACBA] text-lg max-w-2xl mx-auto mb-10">
              Jelajahi ribuan pilihan produk dari berbagai kategori. Temukan yang kamu butuhkan dalam satu pengalaman belanja yang lebih mudah.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-[#D8B879] text-[#080B12] font-semibold rounded-xl flex items-center justify-center gap-2">
                Jelajahi Produk <ChevronRight size={20} />
              </button>
              <button className="px-8 py-4 border border-[#182131] text-white font-semibold rounded-xl">
                Cari Kategori
              </button>
            </div>
          </div>
        </section>

        {/* KATEGORI */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#F5F1E8] mb-4">Jelajahi Kategori</h2>
            <p className="text-[#A4ACBA] mb-10">Temukan produk berdasarkan minatmu</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map(cat => (
                <div key={cat.id} className="bg-[#182131] rounded-xl p-6 hover:shadow-[0_0_20px_rgba(216,184,121,0.15)]">
                  <h3 className="text-lg font-semibold text-[#F5F1E8]">{cat.name}</h3>
                  <p className="text-[#A4ACBA] text-sm mt-1">{cat.count} produk</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUK */}
        <section className="py-20 px-4 bg-[#111827]/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#F5F1E8] mb-4">Produk Pilihan</h2>
            <p className="text-[#A4ACBA] mb-10">Koleksi produk yang telah kami kurasi</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {featuredProducts.map(prod => (
                <div key={prod.id} className="bg-[#182131] rounded-xl overflow-hidden">
                  <div className="h-44 bg-[#111827] flex items-center justify-center text-[#A4ACBA]">DEMO</div>
                  <div className="p-4">
                    <span className="text-xs text-[#D8B879]">{prod.category}</span>
                    <h3 className="text-[#F5F1E8] font-medium mt-1">{prod.name}</h3>
                    <div className="flex items-center gap-1 mt-2">
                      <Star size={14} className="text-[#D8B879]" />
                      <span className="text-xs text-[#A4ACBA]">{prod.rating}</span>
                    </div>
                    <p className="text-[#D8B879] font-semibold mt-2">{prod.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KEUNGGULAN */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#F5F1E8] mb-4 text-center">Mengapa INTANSHOP?</h2>
            <p className="text-[#A4ACBA] mb-12 text-center">Pengalaman belanja yang lebih cerdas untukmu</p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-[#182131] rounded-xl p-8 text-center">
                <div className="w-14 h-14 bg-[#D8B879]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Truck size={28} className="text-[#D8B879]" />
                </div>
                <h3 className="text-xl font-semibold text-[#F5F1E8] mb-2">Pengiriman Cepat</h3>
                <p className="text-[#A4ACBA]">Berkolaborasi dengan marketplace terpercaya.</p>
              </div>
              <div className="bg-[#182131] rounded-xl p-8 text-center">
                <div className="w-14 h-14 bg-[#D8B879]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield size={28} className="text-[#D8B879]" />
                </div>
                <h3 className="text-xl font-semibold text-[#F5F1E8] mb-2">Keamanan Transaksi</h3>
                <p className="text-[#A4ACBA]">Semua pembelian diarahkan melalui platform resmi.</p>
              </div>
              <div className="bg-[#182131] rounded-xl p-8 text-center">
                <div className="w-14 h-14 bg-[#D8B879]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <RefreshCw size={28} className="text-[#D8B879]" />
                </div>
                <h3 className="text-xl font-semibold text-[#F5F1E8] mb-2">Rekomendasi Cerdas</h3>
                <p className="text-[#A4ACBA]">Sistem membantu menemukan produk terbaik untukmu.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#111827] border-t border-[#182131] py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-xl font-bold text-[#F5F1E8] mb-4">INTAN<span className="text-[#D8B879]">SHOP</span></div>
          <p className="text-[#A4ACBA] text-sm mb-4">A Smarter Way to Shop</p>
          <p className="text-[#A4ACBA] text-sm">© 2026 INTANSHOP. Semua hak dilindungi.</p>
        </div>
      </footer>
    </div>
  )
}
