import React from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, MapPin } from "lucide-react";

const HERO_IMG =
  "https://images.pexels.com/photos/9146943/pexels-photo-9146943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1800";

export default function Hero() {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen w-full flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Royal Barber interiér"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#050505]/95 via-[#050505]/75 to-[#050505]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_85%)]" />
      </div>

      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-12 h-px bg-[#C5A059]" />
          <span className="text-[#C5A059] uppercase text-xs tracking-[0.4em]">
            Praha · Est. 2014
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          data-testid="hero-title"
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight max-w-5xl"
        >
          Prémiový <em className="not-italic gold-text">barber shop</em>
          <br />
          v srdci Prahy.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-8 text-base md:text-lg text-[#A1A1AA] max-w-xl leading-relaxed"
          data-testid="hero-subtitle"
        >
          Moderní střihy, úprava vousů a profesionální péče pro každého muže.
          Klasické řemeslo v moderním provedení.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="mailto:info@royalbarber.cz?subject=Rezervace%20termínu&body=Dobrý%20den%2C%20chtěl%20bych%20si%20rezervovat%20termín%20na..."
            data-testid="hero-reservation-button"
            className="group inline-flex items-center justify-center gap-3 px-8 py-5 bg-[#C5A059] text-[#050505] hover:bg-[#D4AF37] transition-all duration-300 text-sm font-semibold tracking-[0.2em] uppercase hover:translate-y-[-2px]"
          >
            <Calendar className="w-5 h-5" strokeWidth={2} />
            Rezervovat termín
          </a>
          <a
            href="tel:+420777123456"
            data-testid="hero-call-button"
            className="group inline-flex items-center justify-center gap-3 px-8 py-5 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#050505] transition-all duration-300 text-sm font-semibold tracking-[0.2em] uppercase"
          >
            <Phone className="w-5 h-5" strokeWidth={2} />
            Zavolat
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-20 flex flex-wrap gap-x-12 gap-y-4 text-sm text-[#A1A1AA]"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C5A059]" />
            Václavské náměstí 1, Praha
          </div>
          <div>
            <span className="text-[#C5A059]">Po–Pá</span> 9:00–19:00
          </div>
          <div>
            <span className="text-[#C5A059]">So</span> 10:00–16:00
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-3">
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#A1A1AA]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-[#C5A059] to-transparent"
        />
      </div>
    </section>
  );
}
