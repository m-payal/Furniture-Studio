"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { HeartIcon, PlusIcon } from "@heroicons/react/24/outline"
import { useStore } from "./StoreProvider"
import Link from "next/link"

export default function ProductCard({ item }) {
  const { addToCart, toggleFav, favorites } = useStore()
  const fav = favorites.find(f => f.id === item.id)

  return (
    <motion.div layout className="group rounded-2xl bg-white shadow-soft overflow-hidden">
      <Link href={`/product/${item.id}`} className="block relative h-56">
        <Image
          src={item.image} alt={item.name} fill sizes="(max-width:768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-medium leading-tight">{item.name}</div>
            <div className="text-sm text-brand-600">{item.category}</div>
          </div>
          <button onClick={()=>toggleFav(item)} className={"p-2 rounded-xl border " + (fav ? "bg-brand-900 text-white border-brand-900":"border-brand-300 hover:bg-brand-100")}>
            <HeartIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="font-semibold">${item.price}</div>
          <button onClick={()=>addToCart(item)} className="px-3 py-2 rounded-xl bg-brand-900 text-white flex items-center gap-1">
            <PlusIcon className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </motion.div>
  )
}
