import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import Hero from '../components/Hero'
import { SlidersHorizontal, TrendingUp, Sparkles } from 'lucide-react'

const brands = ['All', 'Apple', 'Samsung', 'Realme', 'OnePlus', 'Google', 'Sony', 'Dell', 'ASUS', 'HP', 'Xiaomi', 'Bose', 'JBL', 'Canon', 'GoPro', 'Anker']
const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Best Discount' },
]

export default function Home() {
  const [searchParams] = useSearchParams()
  const catParam = searchParams.get('cat') || 'all'
  const searchParam = searchParams.get('search') || ''

  const [activeCat, setActiveCat] = useState(catParam)
  const [activeBrand, setActiveBrand] = useState('All')
  const [sort, setSort] = useState('default')

  React.useEffect(() => { setActiveCat(catParam) }, [catParam])

  const filtered = useMemo(() => {
    let list = [...products]
    if (searchParam) {
      const q = searchParam.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    } else if (activeCat !== 'all') {
      list = list.filter(p => p.category === activeCat)
    }
    if (activeBrand !== 'All') list = list.filter(p => p.brand === activeBrand)
    switch (sort) {
      case 'price-asc': return list.sort((a, b) => a.price - b.price)
      case 'price-desc': return list.sort((a, b) => b.price - a.price)
      case 'rating': return list.sort((a, b) => b.rating - a.rating)
      case 'discount': return list.sort((a, b) => (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice)
      default: return list
    }
  }, [activeCat, activeBrand, sort, searchParam])

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 20px' }}>
      {/* Hero */}
      {!searchParam && activeCat === 'all' && <Hero />}

      {/* Search result header */}
      {searchParam && (
        <div style={{ marginBottom: 24, padding: '16px 20px', background: 'var(--bg2)', borderRadius: 16, border: '1px solid var(--border)' }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>Search results for: </span>
          <span style={{ color: 'var(--primary)', fontWeight: 800 }}>"{searchParam}"</span>
          <span style={{ color: 'var(--text2)', marginLeft: 8 }}>({filtered.length} products)</span>
        </div>
      )}

      {/* Stats bar */}
      {!searchParam && (
        <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
          {[
            { icon: '📦', label: '30+ Products', color: '#6366f1' },
            { icon: '🏷️', label: '15+ Brands', color: '#f59e0b' },
            { icon: '🚚', label: 'Free Delivery', color: '#10b981' },
            { icon: '↩️', label: '30-Day Returns', color: '#ef4444' },
            { icon: '🔒', label: 'Secure Payment', color: '#8b5cf6' },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 16px', background: 'var(--bg2)', borderRadius: 12,
              border: '1px solid var(--border)', fontSize: 13, fontWeight: 600,
            }}>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              <span style={{ color: s.color }}>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Category chips */}
      {!searchParam && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Sparkles size={18} color="var(--primary)" />
            <span style={{ fontWeight: 700, fontSize: 16 }}>Categories</span>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat.id} className={`chip ${activeCat === cat.id ? 'active' : ''}`}
                onClick={() => { setActiveCat(cat.id); setActiveBrand('All') }}>
                <span>{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Brand filter + Sort */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <SlidersHorizontal size={16} color="var(--text2)" />
          {brands.map(b => (
            <button key={b} className={`chip ${activeBrand === b ? 'active' : ''}`}
              style={{ fontSize: 12, padding: '4px 12px' }}
              onClick={() => setActiveBrand(b)}>
              {b}
            </button>
          ))}
        </div>
        <select
          value={sort} onChange={e => setSort(e.target.value)}
          className="input"
          style={{ width: 'auto', minWidth: 180 }}
        >
          {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* Section title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <TrendingUp size={22} color="var(--primary)" />
        <h2 className="section-title">
          {searchParam ? 'Search Results' : activeCat === 'all' ? 'All Products' : categories.find(c => c.id === activeCat)?.name || 'Products'}
        </h2>
        <span style={{ color: 'var(--text2)', fontSize: 14, fontWeight: 500 }}>({filtered.length})</span>
      </div>

      {/* Products grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🔍</div>
          <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>No products found</div>
          <div style={{ fontSize: 14 }}>Try a different search or category</div>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
