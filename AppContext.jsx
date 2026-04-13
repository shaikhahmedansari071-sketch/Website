import React, { createContext, useContext, useState, useEffect } from 'react'
import { currencies } from '../data/products'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('wishlist') || '[]'))
  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem('currency')
    return saved ? JSON.parse(saved) : currencies[0]
  })
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => { localStorage.setItem('currency', JSON.stringify(currency)) }, [currency])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 2500)
  }

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    showNotification(`${product.name} added to cart!`)
  }

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id))

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id)
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }

  const toggleWishlist = (product) => {
    const inWishlist = wishlist.find(i => i.id === product.id)
    if (inWishlist) {
      setWishlist(prev => prev.filter(i => i.id !== product.id))
      showNotification(`Removed from wishlist`, 'info')
    } else {
      setWishlist(prev => [...prev, product])
      showNotification(`${product.name} added to wishlist!`, 'heart')
    }
  }

  const isInWishlist = (id) => wishlist.some(i => i.id === id)

  const convertPrice = (priceInr) => {
    const converted = priceInr * currency.rate
    if (currency.code === 'JPY') return `${currency.symbol}${Math.round(converted).toLocaleString()}`
    return `${currency.symbol}${converted.toLocaleFixed ? converted.toLocaleFixed(2) : converted.toFixed(2).replace(/\.00$/, '')}`
  }

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount,
      wishlist, toggleWishlist, isInWishlist,
      currency, setCurrency,
      convertPrice,
      notification,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
