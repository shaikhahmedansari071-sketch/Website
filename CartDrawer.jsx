import React from 'react'
import { X, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function CartDrawer({ onClose }) {
  const { cart, removeFromCart, updateQty, cartTotal, convertPrice } = useApp()

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="drawer">
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingCart size={22} color="white" />
            <span style={{ fontWeight: 800, fontSize: 18, color: 'white' }}>Your Cart</span>
            <span style={{
              background: 'rgba(255,255,255,0.3)', color: 'white',
              borderRadius: '50%', width: 24, height: 24, fontSize: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
            }}>{cart.length}</span>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', color: 'white', display: 'flex' }}>
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {cart.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🛒</div>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Cart is empty</div>
              <div style={{ fontSize: 14 }}>Add some awesome products!</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cart.map(item => (
                <div key={item.id} className="card" style={{ padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <img src={item.image} alt={item.name}
                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }}
                    onError={e => e.target.style.display = 'none'}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2, color: 'var(--text)' }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600, marginBottom: 6 }}>{item.brand}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className="qty-control">
                        <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={12} /></button>
                        <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={12} /></button>
                      </div>
                      <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 14 }}>
                        {convertPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)}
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

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', background: 'var(--bg2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontWeight: 600, color: 'var(--text2)' }}>Subtotal</span>
              <span style={{ fontWeight: 800, fontSize: 20, color: 'var(--primary)' }}>{convertPrice(cartTotal)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16 }}>
              Proceed to Checkout
            </button>
            <button onClick={onClose} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
