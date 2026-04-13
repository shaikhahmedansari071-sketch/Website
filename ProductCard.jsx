import React, { useState } from 'react'
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist, convertPrice } = useApp()
  const [imgError, setImgError] = useState(false)
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()
  const inWish = isInWishlist(product.id)
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  return (
    <div
      className="card fade-in"
      style={{ animationDelay: `${index * 0.08}s`, cursor: 'pointer', position: 'relative' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badge */}
      {product.badge && (
        <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 2 }}>
          <span className="badge" style={{ background: product.badgeColor }}>{product.badge}</span>
        </div>
      )}

      {/* Discount */}
      {discount > 0 && (
        <div style={{ position: 'absolute', top: 12, right: 48, zIndex: 2 }}>
          <span className="badge" style={{ background: '#10b981' }}>-{discount}%</span>
        </div>
      )}

      {/* Wishlist */}
      <button
        className={`heart-btn ${inWish ? 'active' : ''}`}
        style={{ position: 'absolute', top: 8, right: 8, zIndex: 2 }}
        onClick={(e) => { e.stopPropagation(); toggleWishlist(product) }}
      >
        <Heart size={18} color={inWish ? '#ef4444' : 'var(--text2)'} fill={inWish ? '#ef4444' : 'none'} />
      </button>

      {/* Image */}
      <div
        style={{
          height: 200, overflow: 'hidden', background: 'var(--bg3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}
        onClick={() => navigate(`/product/${product.id}`)}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.4s ease',
              transform: hovered ? 'scale(1.08)' : 'scale(1)',
            }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div style={{ fontSize: 64, opacity: 0.3 }}>📦</div>
        )}
        {/* Hover overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(99,102,241,0.6), transparent)',
          opacity: hovered ? 1 : 0, transition: 'opacity 0.3s',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12,
        }}>
          <button
            className="btn"
            style={{ background: 'white', color: '#6366f1', fontSize: 12, padding: '6px 14px' }}
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`) }}
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '14px 16px' }} onClick={() => navigate(`/product/${product.id}`)}>
        <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
          {product.brand}
        </div>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, lineHeight: 1.3, color: 'var(--text)' }}>
          {product.name}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 8, lineHeight: 1.4 }}>
          {product.description.substring(0, 60)}...
        </div>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <div className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</div>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{product.rating}</span>
          <span style={{ fontSize: 11, color: 'var(--text2)' }}>({product.reviews.toLocaleString()})</span>
        </div>

        {/* Colors */}
        {product.colors && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {product.colors.map((c, i) => (
              <div key={i} className="color-swatch" style={{ background: c }} title={c} />
            ))}
          </div>
        )}

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>
            {convertPrice(product.price)}
          </span>
          <span style={{ fontSize: 13, color: 'var(--text2)', textDecoration: 'line-through' }}>
            {convertPrice(product.originalPrice)}
          </span>
        </div>
      </div>

      {/* Add to cart */}
      <div style={{ padding: '0 16px 16px' }}>
        <button
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={(e) => { e.stopPropagation(); addToCart(product) }}
        >
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  )
}
