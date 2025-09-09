"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const items = [
  { slug: "soft-seatings", title: "Sofa", img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNvZmF8ZW58MHx8MHx8fDA%3D" },
  { slug: "seatings",       title: "Seatings",      img: "https://plus.unsplash.com/premium_photo-1674815329902-b7f159e5d15f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3Rvb2xzfGVufDB8fDB8fHww" },
  { slug: "tables",         title: "Tables",        img: "https://images.unsplash.com/photo-1647967527216-adea2f078e07?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmVlJTIwdGFibGV8ZW58MHx8MHx8fDA%3D" },
  { slug: "storage",        title: "Storage",       img: "https://images.unsplash.com/photo-1528027656671-6d156f4f1f48?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3VwYm9hcmR8ZW58MHx8MHx8fDA%3D" },
  { slug: "bedroom",        title: "Bedroom",       img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmVkcm9vbXxlbnwwfHwwfHx8MA%3D%3D" },
  { slug: "rugs",           title: "Rugs",          img: "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cnVnc3xlbnwwfHwwfHx8MA%3D%3D" }
];

export default function CategoryTiles() {
  return (
    <section className="container-pad mt-16">
      <h2 className="text-2xl font-semibold">Shop by category</h2>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-brand-200 rounded-2xl overflow-hidden bg-brand-50">
        {items.map((it, i) => (
          <Link
            key={it.slug}
            href={`/category/${it.slug}`}
            className="relative aspect-[3/2] isolate group overflow-hidden"
          >
            {/* subtle grid lines */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-x-0 top-0 h-px bg-brand-200/70" />
              <div className="absolute inset-y-0 left-0 w-px bg-brand-200/70" />
            </div>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="absolute inset-0"
            >
              {/* full image */}
              <Image
                src={it.img}
                alt={it.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* overlay text */}
              <div className="absolute bottom-0 inset-x-0 bg-black/40 py-3 text-center font-semibold text-lg text-white">
                {it.title}
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
