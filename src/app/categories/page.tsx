'use client'
import { categories } from '@/lib/demo-data'

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-ivory mb-2">Kategori</h1>
        <p className="text-muted mb-10">Temukan produk berdasarkan kategori favoritmu</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-surface rounded-xl p-6 hover:glow transition-all cursor-pointer border border-surface/50 group">
              <h3 className="text-xl font-semibold text-ivory group-hover:text-gold transition-colors">{cat.name}</h3>
              <p className="text-muted text-sm mt-2">{cat.count} produk</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
