"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useStore } from "@/components/StoreProvider"

export default function ProductDetail({ params }) {
  const { id } = params
  const [item, setItem] = useState(null)
  const { addToCart } = useStore()

  useEffect(()=>{
    fetch(`/api/products?id=${id}`).then(r=>r.json()).then(d=>setItem(d))
  }, [id])

  if(!item) return <div className="container-pad py-10">Loading...</div>

  return (
    <section className="container-pad py-10 grid lg:grid-cols-2 gap-10">
      <div className="relative h-80 sm:h-[30rem] rounded-3xl overflow-hidden shadow-soft">
        <Image src={item.image} alt={item.name} fill className="object-cover"/>
      </div>
      <div>
        <h1 className="text-3xl font-semibold">{item.name}</h1>
        <div className="mt-2 text-brand-700 capitalize">{item.category}</div>
        <div className="mt-4 text-2xl font-semibold">${item.price}</div>
        <p className="mt-4 text-brand-700 max-w-prose">{item.description}</p>
        <button onClick={()=>addToCart(item)} className="mt-6 px-6 py-3 rounded-xl bg-brand-900 text-white">Add to cart</button>
      </div>
    </section>
  )
}
