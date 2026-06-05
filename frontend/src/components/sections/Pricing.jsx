import React from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const ITEMS = [
  { name: "Pánský střih", price: "550 Kč", note: "Konzultace · mytí · střih · styling" },
  { name: "Úprava vousů", price: "300 Kč", note: "Tvarování · zastřižení · olej" },
  { name: "Střih + vousy", price: "750 Kč", note: "Kompletní úprava" },
  { name: "Holení břitvou", price: "400 Kč", note: "Horký ručník · balzám po holení" },
];

export default function Pricing() {
  return (
    <section
      id="cenik"
      data-testid="pricing-section"
      className="relative py-24 md:py-32 bg-[#080806] border-y border-white/5"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-12 h-px bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase text-xs tracking-[0.4em]">
              02 — Ceník
            </span>
            <span className="w-12 h-px bg-[#C5A059]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Transparentní <em className="gold-text not-italic">ceník</em>.
          </h2>
          <p className="mt-5 text-[#A1A1AA] max-w-xl mx-auto">
            Žádné skryté poplatky. Cena se odvíjí pouze od služby, kterou si vyberete.
          </p>
        </motion.div>

        <div className="mt-16 md:mt-20">
          <ul className="space-y-6">
            {ITEMS.map((it, i) => (
              <motion.li
                key={it.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-testid={`pricing-item-${i}`}
                className="flex items-end gap-4 group"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-2xl md:text-3xl text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">
                    {it.name}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] mt-1">{it.note}</p>
                </div>
                <span className="dotted-leader hidden sm:block" />
                <span className="font-display text-2xl md:text-3xl gold-text tracking-tight whitespace-nowrap">
                  {it.price}
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-20 text-center"
          >
            <a
              href="mailto:info@royalbarber.cz?subject=Rezervace%20termínu"
              data-testid="pricing-reservation-button"
              className="inline-flex items-center gap-3 px-8 py-5 bg-[#C5A059] text-[#050505] hover:bg-[#D4AF37] transition-all duration-300 text-sm font-semibold tracking-[0.2em] uppercase hover:translate-y-[-2px]"
            >
              <Calendar className="w-5 h-5" />
              Rezervovat termín
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
