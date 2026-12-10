import { categories } from '@/lib/demo-data'

export default function CategoryCards() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-ivory mb-4">Jelajahi Kategori</h2>
        <p className="text-muted mb-10">Temukan produk berdasarkan minatmu</p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-surface rounded-xl p-6 hover:glow transition-all cursor-pointer border border-surface/50">
              <h3 className="text-lg font-semibold text-ivory">{cat.name}</h3>
              <p className="text-muted text-sm mt-1">{cat.count} produk</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
