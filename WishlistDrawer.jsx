import React from 'react'
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function WishlistDrawer({ onClose }) {
  const { wishlist, toggleWishlist, addToCart, convertPrice } = useApp()

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="drawer">
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #ef4444, #f97316)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Heart size={22} color="white" fill="white" />
            <span style={{ fontWeight: 800, fontSize: 18, color: 'white' }}>Wishlist</span>
            <span style={{
              background: 'rgba(255,255,255,0.3)', color: 'white',
              borderRadius: '50%', width: 24, height: 24, fontSize: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
            }}>{wishlist.length}</span>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', color: 'white', display: 'flex' }}>
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {wishlist.length === 0 ? (
            <div className="empty-state">
              <div className="icon">💝</div>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Wishlist is empty</div>
              <div style={{ fontSize: 14 }}>Save products you love!</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {wishlist.map(item => (
                <div key={item.id} className="card" style={{ padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <img src={item.image} alt={item.name}
                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }}
                    onError={e => e.target.style.display = 'none'}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2, color: 'var(--text)' }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600, marginBottom: 6 }}>{item.brand}</div>
                    <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 15, marginBottom: 8 }}>
                      {convertPrice(item.price)}
                    </div>
                    <button
                      className="btn btn-primary"
                      style={{ fontSize: 12, padding: '6px 12px' }}
                      onClick={() => { addToCart(item); onClose() }}
                    >
                      <ShoppingCart size={13} /> Add to Cart
                    </button>
                  </div>
                  <button onClick={() => toggleWishlist(item)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--red)', padding: 4, borderRadius: 6, transition: 'all 0.2s', flexShrink: 0 }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
