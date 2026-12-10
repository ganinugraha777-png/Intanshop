import { demoProducts } from './demo-data'

export function searchProducts(query: string) {
  const normalizedQuery = query.toLowerCase().trim()

  return demoProducts.filter(p =>
    p.name.toLowerCase().includes(normalizedQuery) ||
    p.category.toLowerCase().includes(normalizedQuery)
  )
}

export function sortProducts(products: typeof demoProducts, sortBy: 'name' | 'price') {
  return [...products].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name)
    }
    return 0
  })
}
