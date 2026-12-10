export default function CategoryCards() {
  const categories = [
    { name: 'Fashion Pria', count: '24 Produk' },
    { name: 'Fashion Wanita', count: '36 Produk' },
    { name: 'Sepatu', count: '18 Produk' },
    { name: 'Elektronik', count: '22 Produk' },
    { name: 'Gadget', count: '15 Produk' },
    { name: 'Aksesoris', count: '28 Produk' },
    { name: 'Kecantikan', count: '31 Produk' },
    { name: 'Rumah Tangga', count: '19 Produk' },
  ]

  return (
    <section className="px-6 py-12 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-ivory">Jelajahi Kategori</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat.name} className="bg-surface p-6 rounded-xl hover:border hover:border-gold/50 transition">
            <h3 className="text-lg font-semibold text-ivory mb-2">{cat.name}</h3>
            <p className="text-sm text-muted">{cat.count}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
