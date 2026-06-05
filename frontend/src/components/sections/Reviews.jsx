import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Tomáš Procházka",
    role: "Stálý zákazník",
    text:
      "Nejlepší barber shop v Praze. Profesionální přístup, příjemné prostředí a střih, který drží přesně tak, jak má. Doporučuji každému.",
  },
  {
    name: "Martin Dvořák",
    role: "Nová návštěva",
    text:
      "Konečně místo, kde si dají záležet. Detail úpravy vousů byl perfektní a celá atmosféra působí opravdu prémiově. Vrátím se určitě.",
  },
  {
    name: "Jakub Novotný",
    role: "Zákazník 3 roky",
    text:
      "Chodím sem pravidelně už třetí rok a vždycky odcházím spokojený. Holení břitvou je zážitek sám o sobě — luxusní rituál.",
  },
];

export default function Reviews() {
  return (
    <section
      id="recenze"
      data-testid="reviews-section"
      className="relative py-24 md:py-32 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-px bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase text-xs tracking-[0.4em]">
              03 — Recenze
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Slova <em className="gold-text not-italic">našich klientů</em>.
          </h2>
        </motion.div>

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((r, i) => (
            <motion.article
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              data-testid={`review-card-${i}`}
              className="relative bg-[#0a0a0a] border border-white/5 hover:border-[#C5A059]/30 p-8 md:p-10 transition-all duration-500 group"
            >
              <Quote className="w-9 h-9 text-[#C5A059]/50 group-hover:text-[#C5A059] transition-colors" strokeWidth={1.2} />

              <div className="mt-6 flex gap-1" data-testid={`review-stars-${i}`}>
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
                ))}
              </div>

              <p className="mt-6 font-display italic text-lg leading-relaxed text-[#F5F5F5]">
                „{r.text}"
              </p>

              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-[#F5F5F5] font-semibold tracking-wide">
                  {r.name}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#A1A1AA] mt-1">
                  {r.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
