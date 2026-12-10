import Hero from '@/components/home/Hero'
import CategoryCards from '@/components/home/CategoryCards'
import ProductCards from '@/components/home/ProductCards'

export default function Home() {
  return (
    <div className="min-h-screen bg-primary">
      <Hero />
      <CategoryCards />
      <ProductCards />
    </div>
  )
}
