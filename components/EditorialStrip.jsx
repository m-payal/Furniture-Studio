"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function EditorialStrip() {
  return (
    <section className="container-pad mt-16">
      <h2 className="text-2xl font-semibold">More perspectives</h2>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {/* Left card */}
        <motion.article initial={{y:12,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true,amount:0.4}} transition={{duration:0.45}}
          className="rounded-3xl overflow-hidden shadow-soft bg-[#cbd5bf]">
          <div className="p-6">
            <h3 className="text-xl font-semibold">Our Sustainable Vision</h3>
            <p className="mt-2 text-brand-800">
              Eco-conscious materials and responsible craftsmanship—sustainability drives every decision.
            </p>
          </div>
          <div className="relative h-40">
            <Image src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop" alt="Green sofa" fill className="object-cover" />
          </div>
        </motion.article>

        {/* Middle card */}
        <motion.article initial={{y:12,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true,amount:0.4}} transition={{duration:0.45,delay:0.05}}
          className="rounded-3xl overflow-hidden shadow-soft bg-white">
          <div className="relative h-60">
            <Image src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1600&auto=format&fit=crop" alt="Timeless seating" fill className="object-cover" />
          </div>
          <div className="p-6 bg-[#efe3b4]">
            <h3 className="text-xl font-semibold">Looking for Timeless Elegance?</h3>
            <p className="mt-2 text-brand-800">Explore our range crafted to bring beauty and function to any space.</p>
          </div>
        </motion.article>

        {/* Right card */}
        <motion.article initial={{y:12,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true,amount:0.4}} transition={{duration:0.45,delay:0.1}}
          className="rounded-3xl overflow-hidden shadow-soft bg-[#f0a6a0]">
          <div className="p-6">
            <h3 className="text-xl font-semibold">Spare Parts</h3>
            <p className="mt-2 text-brand-900/90">
              We stock select components to extend product life. Email customercare@nordform.com for help.
            </p>
          </div>
          <div className="relative h-40">
            <Image src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1600&auto=format&fit=crop" alt="Outdoor scene" fill className="object-cover" />
          </div>
        </motion.article>
      </div>
    </section>
  );
}
