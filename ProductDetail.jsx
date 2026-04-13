import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useApp } from '../context/AppContext'
import { ShoppingCart, Heart, ArrowLeft, Star, Shield, Truck, RotateCcw, Zap } from 'lucide-react'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isInWishlist, convertPrice } = useApp()
  const product = products.find(p => p.id === parseInt(id))
  const [selectedColor, setSelectedColor] = useState(0)
  const [qty, setQty] = useState(1)
  const [imgError, setImgError] = useState(false)
  const [tab, setTab] = useState('overview')

  if (!product) return (
    <div className="empty-state" style={{ marginTop: 80 }}>
      <div className="icon">😕</div>
      <div style={{ fontWeight: 700, fontSize: 20 }}>Product not found</div>
      <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Go Home</button>
    </div>
  )

  const inWish = isInWishlist(product.id)
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 20px' }}>
      {/* Back */}
      <button className="btn btn-outline" style={{ marginBottom: 24 }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginBottom: 60 }}>
        {/* Image */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ height: 420, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            {product.badge && (
              <div style={{ position: 'absolute', top: 16, left: 16 }}>
                <span className="badge" style={{ background: product.badgeColor, fontSize: 13, padding: '5px 14px' }}>{product.badge}</span>
              </div>
            )}
            {discount > 0 && (
              <div style={{ position: 'absolute', top: 16, right: 16 }}>
                <span className="badge" style={{ background: '#10b981', fontSize: 13, padding: '5px 14px' }}>-{discount}% OFF</span>
              </div>
            )}
            {!imgError ? (
              <img src={product.image} alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                onError={() => setImgError(true)}
                onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              />
            ) : (
              <div style={{ fontSize: 100 }}>📦</div>
            )}
          </div>
          {/* Color swatches */}
          {product.colors && (
            <div style={{ padding: '16px 20px', display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 600 }}>Colors:</span>
              {product.colors.map((c, i) => (
                <div key={i} onClick={() => setSelectedColor(i)}
                  style={{
                    width: 28, height: 28, borderRadius: '50%', background: c,
                    border: selectedColor === i ? '3px solid var(--primary)' : '2px solid var(--border)',
                    cursor: 'pointer', transition: 'all 0.2s', transform: selectedColor === i ? 'scale(1.2)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
              {product.brand}
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: 'var(--text)', lineHeight: 1.2, marginBottom: 12 }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div className="stars" style={{ fontSize: 18 }}>
                {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
              </div>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{product.rating}</span>
              <span style={{ color: 'var(--text2)', fontSize: 14 }}>({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 20 }}>
              <span style={{ fontSize: 36, fontWeight: 900, color: 'var(--primary)' }}>
                {convertPrice(product.price)}
              </span>
              <span style={{ fontSize: 18, color: 'var(--text2)', textDecoration: 'line-through' }}>
                {convertPrice(product.originalPrice)}
              </span>
              {discount > 0 && (
                <span className="badge" style={{ background: '#10b981', fontSize: 13 }}>Save {discount}%</span>
              )}
            </div>

            <p style={{ color: 'var(--text2)', fontSize: 15, lineHeight: 1.6, marginBottom: 20 }}>
              {product.description}
            </p>
          </div>

          {/* Qty */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontWeight: 600, color: 'var(--text2)' }}>Quantity:</span>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span style={{ fontWeight: 700, fontSize: 18, minWidth: 32, textAlign: 'center' }}>{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '14px', fontSize: 16 }}
              onClick={() => { for (let i = 0; i < qty; i++) addToCart(product) }}>
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button
              className={`btn ${inWish ? 'btn-danger' : 'btn-outline'}`}
              style={{ padding: '14px 20px' }}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={20} fill={inWish ? 'white' : 'none'} />
            </button>
          </div>

          {/* Perks */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { icon: <Truck size={16} />, text: 'Free Delivery', sub: 'On orders above ₹999' },
              { icon: <RotateCcw size={16} />, text: '30-Day Returns', sub: 'Hassle-free returns' },
              { icon: <Shield size={16} />, text: '1 Year Warranty', sub: 'Manufacturer warranty' },
              { icon: <Zap size={16} />, text: 'Fast Shipping', sub: '2-3 business days' },
            ].map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', background: 'var(--bg3)', borderRadius: 12,
                border: '1px solid var(--border)',
              }}>
                <span style={{ color: 'var(--primary)' }}>{p.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 12 }}>{p.text}</div>
                  <div style={{ fontSize: 11, color: 'var(--text2)' }}>{p.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid var(--border)' }}>
          {['overview', 'specs', 'reviews'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{
                padding: '10px 20px', border: 'none', background: 'none', cursor: 'pointer',
                fontWeight: 700, fontSize: 14, textTransform: 'capitalize',
                color: tab === t ? 'var(--primary)' : 'var(--text2)',
                borderBottom: tab === t ? '2px solid var(--primary)' : '2px solid transparent',
                marginBottom: -2, transition: 'all 0.2s',
              }}>
              {t}
            </button>
          ))}
        </div>
        <div style={{ padding: '20px', background: 'var(--bg2)', borderRadius: 16, border: '1px solid var(--border)' }}>
          {tab === 'overview' && (
            <div>
              <p style={{ color: 'var(--text2)', lineHeight: 1.8, fontSize: 15 }}>{product.description}</p>
              <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.description.split(',').map((feat, i) => (
                  <span key={i} style={{ padding: '6px 14px', background: 'var(--bg3)', borderRadius: 20, fontSize: 13, color: 'var(--text)', border: '1px solid var(--border)' }}>
                    ✓ {feat.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
          {tab === 'specs' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                ['Brand', product.brand],
                ['Category', product.category],
                ['Rating', `${product.rating}/5 (${product.reviews} reviews)`],
                ['Availability', product.inStock ? '✅ In Stock' : '❌ Out of Stock'],
                ['Colors', `${product.colors?.length || 1} variants`],
                ['Warranty', '1 Year Manufacturer'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--bg3)', borderRadius: 10 }}>
                  <span style={{ color: 'var(--text2)', fontWeight: 600, fontSize: 13 }}>{k}</span>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{v}</span>
                </div>
              ))}
            </div>
          )}
          {tab === 'reviews' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 48, fontWeight: 900, color: 'var(--primary)' }}>{product.rating}</div>
                  <div className="stars" style={{ fontSize: 20 }}>{'★'.repeat(Math.floor(product.rating))}</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)' }}>{product.reviews.toLocaleString()} reviews</div>
                </div>
                <div style={{ flex: 1 }}>
                  {[5,4,3,2,1].map(star => (
                    <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 12, width: 8 }}>{star}</span>
                      <span style={{ color: '#fbbf24' }}>★</span>
                      <div className="rating-bar" style={{ flex: 1 }}>
                        <div className="rating-fill" style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 7 : 2}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="section-title" style={{ marginBottom: 20 }}>Related Products</h2>
          <div className="products-grid">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      )}
    </div>
  )
}
