'use client'
// ... sisa kode tetap sama

import { Search, Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass border-b border-surface/50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-ivory tracking-wider">INTAN<span className="text-gold">SHOP</span></Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white hover:text-gold transition-colors">Home</Link>
            <Link href="/categories" className="text-muted hover:text-gold transition-colors">Kategori</Link>
            <Link href="/products" className="text-muted hover:text-gold transition-colors">Produk</Link>
            <a href="#" className="text-muted hover:text-gold transition-colors">Trending</a>
            <a href="#" className="text-muted hover:text-gold transition-colors">Tentang</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/products" className="p-2 text-muted hover:text-white transition-colors">
              <Search size={20} />
            </Link>
            <button className="p-2 text-muted hover:text-white transition-colors">
              <Heart size={20} />
            </button>
            <button className="md:hidden p-2 text-muted" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-surface pt-4">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-white py-2">Home</Link>
              <Link href="/categories" className="text-muted py-2">Kategori</Link>
              <Link href="/products" className="text-muted py-2">Produk</Link>
              <a href="#" className="text-muted py-2">Trending</a>
              <a href="#" className="text-muted py-2">Tentang</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

