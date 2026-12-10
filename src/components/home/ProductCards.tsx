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
    <section style={{padding: '3rem 1.5rem'}}>
      <div style={{maxWidth: '64rem', margin: '0 auto'}}>
        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#F5F1E8', marginBottom: '2rem'}}>Produk Pilihan</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem'}}>
          {products.map((prod) => (
            <div key={prod.name} style={{backgroundColor: '#182131', padding: '1.5rem', borderRadius: '0.75rem'}}>
              <h3 style={{fontSize: '1.125rem', fontWeight: 600, color: '#F5F1E8', marginBottom: '0.5rem'}}>{prod.name}</h3>
              <p style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#D8B879'}}>{prod.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
