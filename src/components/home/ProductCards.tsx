export default function ProductCards() {
  const products = [
    { name: 'Sepatu Sneaker Premium', price: 'Rp 299.000' },
    { name: 'Kemeja Linen Modern', price: 'Rp 199.000' },
    { name: 'Headphone Wireless', price: 'Rp 349.000' },
    { name: 'Tas Ransel Minimalis', price: 'Rp 249.000' },
    { name: 'Jam Tangan Casual', price: 'Rp 279.000' },
    { name: 'Hoodie Comfortable', price: 'Rp 229.000' },
  ]

  return (
    <section className="px-6 py-12 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-[#F5F1E8]">Produk Pilihan</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((prod) => (
          <div key={prod.name} className="bg-[#182131] p-6 rounded-xl hover:border hover:border-[#D8B879]/50 transition">
            <h3 className="text-lg font-semibold text-[#F5F1E8] mb-2">{prod.name}</h3>
            <p className="text-[#D8B879] text-xl font-bold">{prod.price}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
