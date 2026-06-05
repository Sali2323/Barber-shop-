import React from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Pricing from "@/components/sections/Pricing";
import Reviews from "@/components/sections/Reviews";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function LandingPage() {
  return (
    <main data-testid="landing-page" className="relative bg-[#050505] text-[#F5F5F5] font-body overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
