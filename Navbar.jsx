import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, Sun, Moon, Search, ChevronDown, Zap, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { categories, currencies } from '../data/products'

export default function Navbar({ onCartOpen, onWishlistOpen }) {
  const { theme, toggleTheme, cartCount, wishlist, currency, setCurrency } = useApp()
  const [catOpen, setCatOpen] = useState(false)
  const [currOpen, setCurrOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const catRef = useRef()
  const currRef = useRef()

  useEffect(() => {
    const handler = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false)
      if (currRef.current && !currRef.current.contains(e.target)) setCurrOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`)
      setSearch('')
      setMobileOpen(false)
    }
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'var(--nav)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      boxShadow: '0 2px 20px var(--shadow)',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: 64 }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
            }}>
              <Zap size={20} color="white" fill="white" />
            </div>
            <span style={{ fontWeight: 900, fontSize: 20, background: 'linear-gradient(135deg, #6366f1, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Tech World
            </span>
          </Link>

          {/* Categories dropdown */}
          <div ref={catRef} style={{ position: 'relative', display: 'flex' }}>
            <button
              onClick={() => { setCatOpen(o => !o); setCurrOpen(false) }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px', borderRadius: 10, border: '1.5px solid var(--border)',
                background: 'var(--bg2)', color: 'var(--text)', cursor: 'pointer',
                fontWeight: 600, fontSize: 14, transition: 'all 0.2s', whiteSpace: 'nowrap',
              }}
            >
              Categories <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: catOpen ? 'rotate(180deg)' : 'none' }} />
            </button>
            {catOpen && (
              <div className="dropdown" style={{ minWidth: 220 }}>
                {categories.map(cat => (
                  <div key={cat.id} className="dropdown-item"
                    onClick={() => { navigate(cat.id === 'all' ? '/' : `/?cat=${cat.id}`); setCatOpen(false) }}>
                    <span style={{ fontSize: 18 }}>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', gap: 8, maxWidth: 500 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text2)' }} />
              <input
                className="input"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search phones, laptops, headsets..."
                style={{ paddingLeft: 36 }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 16px', flexShrink: 0 }}>
              <Search size={16} />
            </button>
          </form>

          {/* Currency */}
          <div ref={currRef} style={{ position: 'relative', flexShrink: 0 }}>
            <button
              onClick={() => { setCurrOpen(o => !o); setCatOpen(false) }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 12px', borderRadius: 10, border: '1.5px solid var(--border)',
                background: 'var(--bg2)', color: 'var(--text)', cursor: 'pointer',
                fontWeight: 600, fontSize: 14, transition: 'all 0.2s',
              }}
            >
              <span>{currency.flag}</span>
              <span>{currency.code}</span>
              <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: currOpen ? 'rotate(180deg)' : 'none' }} />
            </button>
            {currOpen && (
              <div className="dropdown" style={{ right: 0, left: 'auto', minWidth: 200 }}>
                {currencies.map(c => (
                  <div key={c.code} className="dropdown-item"
                    style={{ background: c.code === currency.code ? 'var(--bg3)' : '' }}
                    onClick={() => { setCurrency(c); setCurrOpen(false) }}>
                    <span style={{ fontSize: 18 }}>{c.flag}</span>
                    <span>{c.name}</span>
                    <span style={{ marginLeft: 'auto', fontWeight: 700, color: 'var(--primary)' }}>{c.symbol}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            style={{
              width: 40, height: 40, borderRadius: 12, border: '1.5px solid var(--border)',
              background: 'var(--bg2)', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            }}
            title="Toggle theme"
          >
            {theme === 'light'
              ? <Moon size={18} color="var(--primary)" />
              : <Sun size={18} color="#fbbf24" />}
          </button>

          {/* Wishlist */}
          <button
            onClick={onWishlistOpen}
            style={{
              position: 'relative', width: 40, height: 40, borderRadius: 12,
              border: '1.5px solid var(--border)', background: 'var(--bg2)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'all 0.2s',
            }}
            title="Wishlist"
          >
            <Heart size={18} color={wishlist.length > 0 ? '#ef4444' : 'var(--text2)'} fill={wishlist.length > 0 ? '#ef4444' : 'none'} />
            {wishlist.length > 0 && (
              <span style={{
                position: 'absolute', top: -6, right: -6,
                background: '#ef4444', color: 'white', borderRadius: '50%',
                width: 18, height: 18, fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{wishlist.length}</span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={onCartOpen}
            style={{
              position: 'relative', display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', borderRadius: 12,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none', color: 'white', cursor: 'pointer',
              fontWeight: 700, fontSize: 14, flexShrink: 0,
              transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
              boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            <ShoppingCart size={18} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span style={{
                background: '#fbbf24', color: '#1a1a1a', borderRadius: '50%',
                width: 20, height: 20, fontSize: 11, fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}
