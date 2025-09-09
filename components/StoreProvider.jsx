"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

const Ctx = createContext(null)

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState([])
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem("fs_cart")||"[]")
      const f = JSON.parse(localStorage.getItem("fs_favs")||"[]")
      setCart(c); setFavorites(f)
    } catch {}
  }, [])

  useEffect(() => { localStorage.setItem("fs_cart", JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem("fs_favs", JSON.stringify(favorites)) }, [favorites])

  const api = useMemo(() => ({
    cart, favorites,
    addToCart: (item) => setCart(prev => {
      const found = prev.find(p => p.id === item.id)
      if(found) return prev.map(p => p.id === item.id ? {...p, qty: p.qty+1} : p)
      return [...prev, {...item, qty:1}]
    }),
    removeFromCart: (id) => setCart(prev => prev.filter(p => p.id !== id)),
    setQty: (id, qty) => setCart(prev => prev.map(p => p.id===id?{...p, qty}:p)),
    toggleFav: (item) => setFavorites(prev => prev.find(f=>f.id===item.id) ? prev.filter(f=>f.id!==item.id) : [...prev, item])
  }), [cart, favorites])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)
