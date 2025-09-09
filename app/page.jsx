"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CategoryTabs from "@/components/CategoryTabs";
import CategoryTiles from "@/components/CategoryTiles";
import EditorialStrip from "@/components/EditorialStrip";
import { Analytics } from "@vercel/analytics/next";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="container-pad pt-10 lg:pt-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.5}}
              className="text-4xl sm:text-5xl font-semibold leading-tight">
              Furniture that feels like home
            </motion.h1>
            <motion.p
                  initial={{opacity:0,y:10}}
                  animate={{opacity:1,y:0}}
                  transition={{duration:0.5, delay:0.1}}
                  className="mt-4 text-lg text-brand-700 max-w-2xl leading-relaxed"
                >
                  Curated pieces, warm materials, and a gentle palette. Explore living, bedroom, and office collections with smooth micro-interactions.  
                  Each piece is thoughtfully chosen to inspire comfort and style, so your home feels truly your own.
                </motion.p>
            <div className="mt-6 flex gap-3">
              <Link href="/category/living" className="px-5 py-3 rounded-xl bg-brand-900 text-white">Shop living</Link>
              <Link href="/visualize" className="px-5 py-3 rounded-xl border border-brand-300 hover:bg-brand-100">
                Visualize your room
              </Link>
            </div>
          </div>

          <motion.div initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} transition={{duration:0.6}}
            className="relative h-72 sm:h-96 lg:h-[28rem] rounded-3xl overflow-hidden shadow-soft">
            <Image
                src="/furniture/Logo.jpg"
                alt="Home"
                fill
                className="object-cover"
                priority
              />
          </motion.div>
        </div>
      </section>

      {/* Explore */}
      <section className="container-pad mt-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Explore</h2>
        </div>
        <p className="text-sm text-brand-600 mt-1">Switch categories and watch the grid animate.</p>
        <div className="mt-6"><CategoryTabs /></div>
      </section>

      <CategoryTiles />
      <EditorialStrip />
    </div>
  );
}
