"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import ProductCard from "./ProductCard"

export default function CategoryTabs({ initial="living" }) {
  const [active, setActive] = useState(initial)
  const [items, setItems] = useState([])

  useEffect(()=>{
    fetch(`/api/products?category=${active}`).then(r=>r.json()).then(setItems)
  }, [active])

  const tabs = ["living","bedroom","office","outdoor"]

  return (
    <div>
      <div className="flex gap-2 flex-wrap">
        {tabs.map(t => (
          <button key={t} onClick={()=>setActive(t)}
            className={"px-4 py-2 rounded-full border capitalize " + (active===t?"bg-brand-900 text-white border-brand-900":"border-brand-300 hover:bg-brand-100")}>
            {t}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}}
          className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {items.map(p => <ProductCard key={p.id} item={p} />)}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
