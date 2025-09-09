"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { ShoppingCartIcon, HeartIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import CartDrawer from "./CartDrawer"

export default function Navbar() {
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur shadow-soft">
      <div className="container-pad flex items-center gap-4 py-3">
        <Link href="/" className="font-semibold tracking-tight text-lg">
          <motion.span initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{duration:0.4}}>Furniture</motion.span>
          <motion.span className="text-brand-600" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{duration:0.6, delay:0.1}}>Studio</motion.span>
        </Link>

        <div className="hidden md:flex items-center gap-6 ml-6">
          <Link href="/category/living" className="hover:text-brand-600">Living</Link>
          <Link href="/category/bedroom" className="hover:text-brand-600">Bedroom</Link>
          <Link href="/category/office" className="hover:text-brand-600">Office</Link>
          <Link href="/visualize" className="hover:text-brand-600">Trends</Link>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <form action={`/search`} className="hidden sm:flex items-center bg-brand-100 rounded-xl px-3">
            <MagnifyingGlassIcon className="w-4 h-4" />
            <input
              value={q} onChange={e=>setQ(e.target.value)}
              name="q" placeholder="Search chairs, sofas..." className="bg-transparent px-2 py-2 outline-none text-sm w-56"
            />
          </form>
          <button onClick={()=>setOpen(true)} aria-label="Open cart" className="relative p-2 rounded-xl hover:bg-brand-100">
            <ShoppingCartIcon className="w-6 h-6" />
          </button>
          <Link href="/favorites" aria-label="Favorites" className="p-2 rounded-xl hover:bg-brand-100">
            <HeartIcon className="w-6 h-6" />
          </Link>
        </div>
      </div>

      <CartDrawer open={open} setOpen={setOpen} />
    </header>
  )
}
