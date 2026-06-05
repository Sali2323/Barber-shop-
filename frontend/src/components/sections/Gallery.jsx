import React from "react";
import { motion } from "framer-motion";

const IMAGES = [
  {
    url: "https://images.pexels.com/photos/32329615/pexels-photo-32329615.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    alt: "Pánský střih",
  },
  {
    url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
    alt: "Barber při práci",
  },
  {
    url: "https://images.pexels.com/photos/8867542/pexels-photo-8867542.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    alt: "Holení břitvou",
  },
  {
    url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
    alt: "Klient v křesle",
  },
  {
    url: "https://images.pexels.com/photos/9992819/pexels-photo-9992819.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    alt: "Úprava vousů",
  },
  {
    url: "https://images.unsplash.com/photo-1647140655214-e4a2d914971f?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
    alt: "Detail střihu",
  },
];

export default function Gallery() {
  return (
    <section
      id="galerie"
      data-testid="gallery-section"
      className="relative py-24 md:py-32 bg-[#080806] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-[#C5A059]" />
              <span className="text-[#C5A059] uppercase text-xs tracking-[0.4em]">
                04 — Galerie
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
              Naše <em className="gold-text not-italic">řemeslo</em> v detailu.
            </h2>
          </div>
          <p className="text-[#A1A1AA] max-w-sm">
            Ukázka prací z posledních týdnů. Každý střih je originální.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {IMAGES.map((img, i) => (
            <motion.div
              key={img.url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              data-testid={`gallery-item-${i}`}
              className={`relative overflow-hidden aspect-square ${
                i === 0 ? "md:row-span-2 md:aspect-auto" : ""
              }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="gallery-img w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
