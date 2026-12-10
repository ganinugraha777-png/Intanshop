export default function Hero() {
  return (
    <section style={{padding: '4rem 1.5rem'}}>
      <div style={{maxWidth: '64rem', margin: '0 auto'}}>
        <h1 style={{fontSize: 'clamp(1.875rem,5vw,3rem)', fontWeight: 'bold', color: '#F5F1E8', lineHeight: '1.2', marginBottom: '1.5rem'}}>
          Temukan Produk yang Tepat.<br />Dengan Cara yang Lebih Cerdas.
        </h1>
        <p style={{color: '#A4ACBA', fontSize: '1.125rem', marginBottom: '2rem', maxWidth: '42rem'}}>
          Jelajahi ribuan pilihan produk dari berbagai kategori. Temukan yang kamu butuhkan dalam satu pengalaman belanja yang lebih mudah.
        </p>
        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          <a href="#" style={{backgroundColor: '#D8B879', color: '#080B12', padding: '0.75rem 2rem', borderRadius: '9999px', fontWeight: 600, textAlign: 'center', textDecoration: 'none'}}>
            Jelajahi Produk
          </a>
          <a href="#" style={{border: '1px solid #D8B879', color: '#D8B879', padding: '0.75rem 2rem', borderRadius: '9999px', fontWeight: 600, textAlign: 'center', textDecoration: 'none'}}>
            Cari Kategori
          </a>
        </div>
      </div>
    </section>
  )
}
