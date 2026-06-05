import React, { useEffect, useState } from "react";
import { Scissors, Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Služby", href: "#sluzby" },
  { label: "Ceník", href: "#cenik" },
  { label: "Recenze", href: "#recenze" },
  { label: "Galerie", href: "#galerie" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#050505]/85 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <a
          href="#hero"
          data-testid="logo-link"
          className="flex items-center gap-3 group"
        >
          <span className="w-10 h-10 grid place-items-center border border-[#C5A059]/40 group-hover:border-[#C5A059] transition-colors">
            <Scissors className="w-5 h-5 text-[#C5A059] rotate-45" strokeWidth={1.5} />
          </span>
          <span className="font-display text-xl tracking-[0.25em] text-[#F5F5F5]">
            ROYAL <span className="text-[#C5A059]">BARBER</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.href.replace("#", "")}`}
              className="text-sm tracking-widest uppercase text-[#A1A1AA] hover:text-[#C5A059] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+420777123456"
            data-testid="nav-call-button"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C5A059] text-[#050505] hover:bg-[#D4AF37] transition-all text-sm font-semibold tracking-wider uppercase"
          >
            <Phone className="w-4 h-4" /> Zavolat
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          data-testid="mobile-menu-toggle"
          className="lg:hidden p-2 text-[#F5F5F5]"
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#050505]/95 backdrop-blur-xl border-t border-white/5 overflow-hidden"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-${l.href.replace("#", "")}`}
                  className="text-base tracking-widest uppercase text-[#A1A1AA] hover:text-[#C5A059] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+420777123456"
                data-testid="mobile-nav-call-button"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] text-[#050505] text-sm font-semibold tracking-wider uppercase"
              >
                <Phone className="w-4 h-4" /> Zavolat +420 777 123 456
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
