import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, ArrowRight } from 'lucide-react'

const slides = [
  {
    title: 'Next-Gen Smartphones',
    subtitle: 'iPhone 15 Pro Max & Galaxy S24 Ultra',
    desc: 'Experience the future in your hands. Top brands, best prices.',
    cta: 'Shop Phones',
    cat: 'phones',
    emoji: '📱',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    title: 'Powerful Laptops',
    subtitle: 'MacBook Pro M3 Max & ROG Zephyrus',
    desc: 'From creative pros to hardcore gamers — we have it all.',
    cta: 'Shop Laptops',
    cat: 'laptops',
    emoji: '💻',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    title: 'Premium Audio',
    subtitle: 'Sony WH-1000XM5 & AirPods Pro',
    desc: 'Immerse yourself in crystal-clear sound with industry-best ANC.',
    cta: 'Shop Audio',
    cat: 'headsets',
    emoji: '🎧',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    title: 'Smart Wearables',
    subtitle: 'Apple Watch Ultra 2 & Galaxy Watch 6',
    desc: 'Stay connected, stay healthy. Premium smartwatches for every lifestyle.',
    cta: 'Shop Watches',
    cat: 'smartwatch',
    emoji: '⌚',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])

  const slide = slides[current]

  return (
    <div style={{
      borderRadius: 24, overflow: 'hidden', marginBottom: 40,
      background: slide.gradient, transition: 'background 0.8s ease',
      position: 'relative', minHeight: 320,
      display: 'flex', alignItems: 'center',
    }}>
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
      <div style={{ position: 'absolute', bottom: -80, right: 100, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
      <div style={{ position: 'absolute', top: 20, right: 200, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />

      <div style={{ padding: '48px 56px', flex: 1, position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Zap size={16} color="rgba(255,255,255,0.9)" fill="rgba(255,255,255,0.9)" />
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
            Tech World Exclusive
          </span>
        </div>
        <h1 key={current} style={{
          fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 900, color: 'white',
          marginBottom: 8, lineHeight: 1.1,
          animation: 'fadeIn 0.5s ease',
        }}>
          {slide.title}
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
          {slide.subtitle}
        </p>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, marginBottom: 28, maxWidth: 400 }}>
          {slide.desc}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            className="btn"
            style={{ background: 'white', color: '#6366f1', fontWeight: 700, fontSize: 15, padding: '12px 28px' }}
            onClick={() => navigate(`/?cat=${slide.cat}`)}
          >
            {slide.cta} <ArrowRight size={16} />
          </button>
          <button
            className="btn"
            style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '2px solid rgba(255,255,255,0.4)', fontWeight: 600 }}
            onClick={() => navigate('/')}
          >
            View All
          </button>
        </div>
      </div>

      {/* Emoji */}
      <div style={{
        fontSize: 'clamp(80px, 12vw, 160px)', padding: '0 56px',
        animation: 'float 3s ease infinite', userSelect: 'none',
        display: 'flex', alignItems: 'center',
      }}>
        {slide.emoji}
      </div>

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} style={{
            width: i === current ? 24 : 8, height: 8, borderRadius: 4,
            background: i === current ? 'white' : 'rgba(255,255,255,0.4)',
            border: 'none', cursor: 'pointer', transition: 'all 0.3s',
          }} />
        ))}
      </div>
    </div>
  )
}
