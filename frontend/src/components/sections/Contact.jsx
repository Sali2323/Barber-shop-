import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Calendar } from "lucide-react";

const HOURS = [
  { day: "Pondělí", time: "9:00 — 19:00" },
  { day: "Úterý", time: "9:00 — 19:00" },
  { day: "Středa", time: "9:00 — 19:00" },
  { day: "Čtvrtek", time: "9:00 — 19:00" },
  { day: "Pátek", time: "9:00 — 19:00" },
  { day: "Sobota", time: "10:00 — 16:00" },
  { day: "Neděle", time: "Zavřeno", closed: true },
];

export default function Contact() {
  return (
    <section
      id="kontakt"
      data-testid="contact-section"
      className="relative py-24 md:py-32 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-px bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase text-xs tracking-[0.4em]">
              05 — Kontakt
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Najdete nás v <em className="gold-text not-italic">centru Prahy</em>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#0a0a0a] p-10 md:p-14"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-[#C5A059] mb-8">
              Spojte se
            </p>

            <a
              href="tel:+420777123456"
              data-testid="contact-phone-link"
              className="group flex items-start gap-5 py-6 border-b border-white/5 hover:border-[#C5A059]/40 transition-colors"
            >
              <Phone className="w-6 h-6 text-[#C5A059] mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-widest uppercase text-[#A1A1AA] mb-2">
                  Telefon
                </p>
                <p className="font-display text-2xl md:text-3xl text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">
                  +420 777 123 456
                </p>
              </div>
            </a>

            <a
              href="mailto:info@royalbarber.cz"
              data-testid="contact-email-link"
              className="group flex items-start gap-5 py-6 border-b border-white/5 hover:border-[#C5A059]/40 transition-colors"
            >
              <Mail className="w-6 h-6 text-[#C5A059] mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-widest uppercase text-[#A1A1AA] mb-2">
                  Email
                </p>
                <p className="font-display text-2xl md:text-3xl text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">
                  info@royalbarber.cz
                </p>
              </div>
            </a>

            <a
              href="https://maps.google.com/?q=Václavské+náměstí+1,+Praha"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-address-link"
              className="group flex items-start gap-5 py-6 hover:opacity-80 transition-opacity"
            >
              <MapPin className="w-6 h-6 text-[#C5A059] mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-widest uppercase text-[#A1A1AA] mb-2">
                  Adresa
                </p>
                <p className="font-display text-2xl md:text-3xl text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">
                  Václavské náměstí 1
                  <br />
                  <span className="text-xl md:text-2xl text-[#A1A1AA]">
                    110 00 Praha
                  </span>
                </p>
              </div>
            </a>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:info@royalbarber.cz?subject=Rezervace%20termínu"
                data-testid="contact-reservation-button"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#C5A059] text-[#050505] hover:bg-[#D4AF37] transition-all text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <Calendar className="w-4 h-4" /> Rezervovat
              </a>
              <a
                href="tel:+420777123456"
                data-testid="contact-call-button"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#C5A059]/50 text-[#C5A059] hover:border-[#C5A059] hover:bg-[#C5A059]/10 transition-all text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <Phone className="w-4 h-4" /> Zavolat
              </a>
            </div>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            data-testid="opening-hours"
            className="bg-[#0a0a0a] p-10 md:p-14 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-[#C5A059]/20 rotate-45 pointer-events-none" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <Clock className="w-5 h-5 text-[#C5A059]" strokeWidth={1.5} />
                <p className="text-xs tracking-[0.4em] uppercase text-[#C5A059]">
                  Otevírací doba
                </p>
              </div>

              <ul className="space-y-4">
                {HOURS.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-baseline gap-3 py-2 border-b border-white/5"
                  >
                    <span className="font-display text-lg md:text-xl text-[#F5F5F5] w-28">
                      {h.day}
                    </span>
                    <span className="dotted-leader hidden sm:block" />
                    <span
                      className={`font-display text-lg md:text-xl ${
                        h.closed ? "text-[#A1A1AA] italic" : "text-[#C5A059]"
                      }`}
                    >
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-sm text-[#A1A1AA] leading-relaxed">
                Doporučujeme rezervovat termín předem — naše kapacita je
                omezená kvůli kvalitě každého střihu.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
