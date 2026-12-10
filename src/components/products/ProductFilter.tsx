'use client'
// ... sisa import

import { useState } from 'react'
import { demoProducts } from '@/lib/demo-data'

interface ProductFilterProps {
  setFilteredProducts: (products: typeof demoProducts) => void
}

export default function ProductFilter({ setFilteredProducts }: ProductFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState('')

  const categorySet = new Set<string>();
demoProducts.forEach(p => categorySet.add(p.category));
const categories = Array.from(categorySet);


  const handleFilter = () => {
    let filtered = [...demoProducts]
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    setFilteredProducts(filtered)
  }

  const resetFilter = () => {
    setSelectedCategory('')
    setFilteredProducts(demoProducts)
  }

  return (
    <div className="bg-surface rounded-xl p-6 border border-surface/50 sticky top-24">
      <h3 className="text-ivory font-semibold text-lg mb-6">Filter</h3>

      <div className="mb-6">
        <label className="text-muted text-sm mb-2 block">Kategori</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full bg-secondary text-white rounded-lg px-4 py-3 border border-surface focus:outline-none focus:border-gold"
        >
          <option value="">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <button onClick={handleFilter} className="flex-1 bg-gold text-primary font-semibold py-3 rounded-lg hover:bg-gold/90 transition-colors">
          Terapkan
        </button>
        <button onClick={resetFilter} className="flex-1 bg-secondary text-white py-3 rounded-lg hover:bg-surface transition-colors border border-surface">
          Reset
        </button>
      </div>
    </div>
  )
}
