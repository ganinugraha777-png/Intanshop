import { useState } from 'react'
import { Search } from 'lucide-react'
import { demoProducts } from '@/lib/demo-data'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<typeof demoProducts>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)

    if (value.length > 0) {
      const filtered = demoProducts.filter(p =>
        p.name.toLowerCase().includes(value.toLowerCase()) ||
        p.category.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered)
    } else {
      setSuggestions([])
    }
  }

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted" size={20} />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Cari produk..."
          className="w-full bg-surface border border-surface/50 rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-muted focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {suggestions.length > 0 && (
        <div className="absolute w-full mt-2 bg-surface rounded-xl border border-surface/50 overflow-hidden z-50">
          {suggestions.map((prod) => (
            <div key={prod.id} className="px-4 py-3 hover:bg-secondary cursor-pointer">
              <p className="text-ivory">{prod.name}</p>
              <p className="text-xs text-muted">{prod.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
