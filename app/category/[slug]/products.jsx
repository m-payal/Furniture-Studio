"use client"

import { useEffect, useState } from "react"
import ProductCard from "@/components/ProductCard"
import { motion } from "framer-motion"

export default function Products({ params }) {
  const { slug } = params
  const [items, setItems] = useState([])
  const [price, setPrice] = useState(1000)
  const [sort, setSort] = useState("featured")

  useEffect(()=>{
    fetch(`/api/products?category=${slug}&max=${price}&sort=${sort}`).then(r=>r.json()).then(setItems)
  }, [slug, price, sort])

  return (
    <section className="container-pad py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold capitalize">{slug}</h1>
        <div className="flex items-center gap-3">
          <label className="text-sm">Max ${price}</label>
          <input type="range" min="50" max="2000" value={price} onChange={e=>setPrice(+e.target.value)} />
          <select value={sort} onChange={e=>setSort(e.target.value)} className="border rounded-xl px-3 py-2">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <motion.div layout className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map(p => <ProductCard key={p.id} item={p} />)}
      </motion.div>
    </section>
  )
}
