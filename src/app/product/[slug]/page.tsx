'use client'
import { useParams } from 'next/navigation'
import ProductDetail from '@/components/products/ProductDetail'
import { demoProducts } from '@/lib/demo-data'

export default function ProductPage() {
  const params = useParams()
  const slug = params.slug as string

  const product = demoProducts.find(p => p.name.toLowerCase().replace(/\s+/g, '-') === slug)

  if (!product) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ivory mb-4">Produk Tidak Ditemukan</h1>
          <p className="text-muted">Maaf, produk yang kamu cari tidak tersedia.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <ProductDetail product={product} />
      </div>
    </div>
  )
}
