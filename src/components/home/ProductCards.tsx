import { demoProducts } from '@/lib/demo-data'

export default function ProductCards() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-ivory mb-4">Produk Pilihan</h2>
        <p className="text-muted mb-10">Koleksi produk yang telah kami kurasi</p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {demoProducts.map((prod) => (
            <div key={prod.id} className="bg-surface rounded-xl overflow-hidden border border-surface/50 hover:glow transition-all">
              <div className="h-44 bg-secondary flex items-center justify-center text-muted text-sm">DEMO</div>
              <div className="p-4">
                <span className="text-xs text-gold">{prod.category}</span>
                <h3 className="text-ivory font-medium mt-1">{prod.name}</h3>
                <p className="text-gold font-semibold mt-2">{prod.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
