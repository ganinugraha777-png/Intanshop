import Link from 'next/link'
import { Heart } from 'lucide-react'

interface Product {
  id: number
  name: string
  price: string
  category: string
}

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  const addToWishlist = (e: React.MouseEvent, product: Product) => {
    e.preventDefault()
    const wishlist = JSON.parse(localStorage.getItem('intanshop_wishlist') || '[]')
    if (!wishlist.some((p: Product) => p.id === product.id)) {
      wishlist.push(product)
      localStorage.setItem('intanshop_wishlist', JSON.stringify(wishlist))
    }
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted">Tidak ada produk yang sesuai dengan filter.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
      {products.map((prod) => (
        <Link key={prod.id} href={`/product/${prod.name.toLowerCase().replace(/\s+/g, '-')}`}>
          <div className="bg-surface rounded-xl overflow-hidden border border-surface/50 hover:glow transition-all group">
            <div className="h-48 bg-secondary flex items-center justify-center text-muted text-sm relative">
              DEMO
              <button
                onClick={(e) => addToWishlist(e, prod)}
                className="absolute top-3 right-3 p-2 bg-surface/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart size={18} className="text-muted hover:text-gold" />
              </button>
            </div>
            <div className="p-4">
              <span className="text-xs text-gold">{prod.category}</span>
              <h3 className="text-ivory font-medium mt-1 group-hover:text-gold transition-colors">{prod.name}</h3>
              <p className="text-gold font-semibold mt-2">{prod.price}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
