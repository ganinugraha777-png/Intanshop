import { Heart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  price: string
  category: string
}

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const addToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('intanshop_wishlist') || '[]')
    if (!wishlist.some((p: Product) => p.id === product.id)) {
      wishlist.push(product)
      localStorage.setItem('intanshop_wishlist', JSON.stringify(wishlist))
    }
  }

  return (
    <div>
      <Link href="/products" className="inline-flex items-center gap-2 text-muted hover:text-ivory mb-8 transition-colors">
        <ArrowLeft size={18} />
        Kembali ke Semua Produk
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-surface rounded-xl h-80 md:h-[450px] flex items-center justify-center text-muted border border-surface/50">
          <span className="text-lg">Foto Produk (DEMO)</span>
        </div>

        <div>
          <span className="text-gold text-sm">{product.category}</span>
          <h1 className="text-3xl font-bold text-ivory mt-2 mb-4">{product.name}</h1>
          <p className="text-2xl font-semibold text-gold mb-6">{product.price}</p>

          <p className="text-muted mb-8">
            Ini adalah deskripsi produk demo. Pada versi asli, informasi lengkap seperti spesifikasi, bahan, ukuran, dan lainnya akan ditampilkan di sini.
          </p>

          <div className="flex gap-4">
            <button className="flex-1 bg-gold text-primary font-semibold py-4 rounded-xl hover:bg-gold/90 transition-colors">
              BELI DI SHOPEE
            </button>
            <button onClick={addToWishlist} className="p-4 bg-surface rounded-xl border border-surface/50 hover:glow transition-all">
              <Heart size={22} className="text-muted hover:text-gold" />
            </button>
          </div>

          <p className="text-xs text-muted mt-6">
            Pembelian akan dilanjutkan melalui Shopee. INTANSHOP dapat menerima komisi dari pembelian yang memenuhi ketentuan program affiliate tanpa biaya tambahan bagi pembeli.
          </p>
        </div>
      </div>
    </div>
  )
}
