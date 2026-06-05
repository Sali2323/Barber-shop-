import React from "react";
import { Instagram, Facebook, Scissors } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-[#030303] border-t border-white/5 py-14"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 grid place-items-center border border-[#C5A059]/40">
              <Scissors className="w-5 h-5 text-[#C5A059] rotate-45" strokeWidth={1.5} />
            </span>
            <div>
              <p className="font-display text-lg tracking-[0.25em] text-[#F5F5F5]">
                ROYAL <span className="text-[#C5A059]">BARBER</span>
              </p>
              <p className="text-xs tracking-widest uppercase text-[#A1A1AA] mt-1">
                Praha · Est. 2014
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-instagram"
              className="group w-12 h-12 grid place-items-center border border-white/10 hover:border-[#C5A059] hover:bg-[#C5A059]/5 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#C5A059] transition-colors" strokeWidth={1.5} />
            </a>
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-facebook"
              className="group w-12 h-12 grid place-items-center border border-white/10 hover:border-[#C5A059] hover:bg-[#C5A059]/5 transition-all"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#C5A059] transition-colors" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-xs tracking-wider text-[#A1A1AA]">
          <p data-testid="footer-copyright">
            © {year} Royal Barber. Všechna práva vyhrazena.
          </p>
          <p>
            Václavské náměstí 1, Praha · +420 777 123 456 · info@royalbarber.cz
          </p>
        </div>
      </div>
    </footer>
  );
}
