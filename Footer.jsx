import React from 'react'
import { Zap } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg2)', borderTop: '1px solid var(--border)',
      marginTop: 60, padding: '40px 20px 20px',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, marginBottom: 32 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={18} color="white" fill="white" />
              </div>
              <span style={{ fontWeight: 900, fontSize: 18, background: 'linear-gradient(135deg, #6366f1, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Tech World
              </span>
            </div>
            <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.6 }}>
              Your one-stop destination for the latest electronics from top brands worldwide.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>Categories</h4>
            {['Smartphones', 'Laptops', 'Headsets', 'Tablets', 'Smartwatches', 'Cameras'].map(c => (
              <div key={c} style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 6, cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{c}</div>
            ))}
          </div>

          {/* Brands */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>Top Brands</h4>
            {['Apple', 'Samsung', 'Realme', 'OnePlus', 'Sony', 'Dell'].map(b => (
              <div key={b} style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 6, cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{b}</div>
            ))}
          </div>

          {/* Support */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>Support</h4>
            {['Help Center', 'Track Order', 'Returns', 'Warranty', 'Contact Us'].map(s => (
              <div key={s} style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 6, cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{s}</div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ color: 'var(--text2)', fontSize: 13 }}>© 2025 Tech World. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <span key={l} style={{ color: 'var(--text2)', fontSize: 12, cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['💳', '🏦', '📱', '💰'].map((icon, i) => (
              <span key={i} style={{ fontSize: 20 }}>{icon}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
