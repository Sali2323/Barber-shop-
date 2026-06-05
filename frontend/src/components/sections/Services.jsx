import React from "react";
import { motion } from "framer-motion";
import { Scissors, Sparkles, UserCheck } from "lucide-react";

// Custom razor icon
const Razor = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 19l4-4" />
    <path d="M9 15l8-8" />
    <path d="M14 4l6 6-3 3-6-6z" />
    <path d="M3 21l2-2" />
  </svg>
);

const SERVICES = [
  {
    title: "Pánský střih",
    desc: "Precizní střih dle vašeho stylu — od klasiky až po moderní fade.",
    Icon: Scissors,
    duration: "45 min",
  },
  {
    title: "Úprava vousů",
    desc: "Tvarování, zastřižení a hloubková péče o vousy s horkým ručníkem.",
    Icon: UserCheck,
    duration: "30 min",
  },
  {
    title: "Střih + vousy",
    desc: "Kompletní úprava střihu a vousů jako jeden propracovaný zážitek.",
    Icon: Sparkles,
    duration: "60 min",
  },
  {
    title: "Holení břitvou",
    desc: "Tradiční mokré holení rovnou břitvou s horkými ručníky a balzámem.",
    Icon: Razor,
    duration: "40 min",
  },
];

export default function Services() {
  return (
    <section
      id="sluzby"
      data-testid="services-section"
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
              01 — Služby
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Řemeslo, které <em className="gold-text not-italic">cítíte</em>.
          </h2>
          <p className="mt-6 text-[#A1A1AA] text-base md:text-lg leading-relaxed">
            Každá služba je provedena s pozorností k detailu. Žádný spěch, jen
            čas věnovaný vám.
          </p>
        </motion.div>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              data-testid={`service-card-${i}`}
              className="group relative bg-[#0a0a0a] hover:bg-[#0f0d08] transition-colors duration-500 p-10 md:p-12 border border-transparent hover:border-[#C5A059]/30"
            >
              <div className="flex items-start gap-6">
                <span className="shrink-0 w-14 h-14 grid place-items-center border border-[#C5A059]/40 group-hover:border-[#C5A059] group-hover:bg-[#C5A059]/5 transition-all">
                  <s.Icon className="w-7 h-7 text-[#C5A059]" strokeWidth={1.5} />
                </span>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl md:text-3xl text-[#F5F5F5]">
                      {s.title}
                    </h3>
                    <span className="text-xs tracking-widest uppercase text-[#A1A1AA] whitespace-nowrap">
                      {s.duration}
                    </span>
                  </div>
                  <p className="mt-4 text-[#A1A1AA] leading-relaxed">{s.desc}</p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-[#C5A059] transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
