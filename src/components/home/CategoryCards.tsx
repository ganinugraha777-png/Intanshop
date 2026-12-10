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
    <section style={{padding: '3rem 1.5rem'}}>
      <div style={{maxWidth: '64rem', margin: '0 auto'}}>
        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#F5F1E8', marginBottom: '2rem'}}>Jelajahi Kategori</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem'}}>
          {categories.map((cat) => (
            <div key={cat.name} style={{backgroundColor: '#182131', padding: '1.5rem', borderRadius: '0.75rem'}}>
              <h3 style={{fontSize: '1.125rem', fontWeight: 600, color: '#F5F1E8', marginBottom: '0.5rem'}}>{cat.name}</h3>
              <p style={{fontSize: '0.875rem', color: '#A4ACBA'}}>{cat.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
