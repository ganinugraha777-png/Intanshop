'use client'
import { useState } from 'react'
import ProductGrid from '@/components/products/ProductGrid'
import ProductFilter from '@/components/products/ProductFilter'
import { demoProducts } from '@/lib/demo-data'

export default function ProductsPage() {
  const [filteredProducts, setFilteredProducts] = useState(demoProducts)

  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-ivory mb-2">Semua Produk</h1>
        <p className="text-muted mb-8">Jelajahi seluruh koleksi produk</p>

        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <ProductFilter setFilteredProducts={setFilteredProducts} />
          </aside>
          <main className="lg:col-span-3">
            <ProductGrid products={filteredProducts} />
          </main>
        </div>
      </div>
    </div>
  )
}
