import React, { useState, useEffect } from "react";
import { PROPERTY_INFO } from "../data/propertyData";
import { ArrowUpRight } from "lucide-react";

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "IMÓVEL", href: "#imovel" },
    { label: "DETALHES", href: "#detalhes" },
    { label: "GALERIA", href: "#galeria" },
    { label: "LOCALIZAÇÃO", href: "#localizacao" },
    { label: "CONTATO", href: "#contato" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#F2EFE9]/95 backdrop-blur-md border-b border-[#161616]/10 py-4 shadow-[0_2px_20px_rgba(0,0,0,0.04)]"
          : "bg-gradient-to-b from-black/60 via-black/20 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left: Corretor branding */}
        <a
          href="#topo"
          className="group flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B39A72]"
        >
          <span
            className={`font-serif tracking-[0.18em] text-sm sm:text-base font-medium uppercase transition-colors duration-300 ${
              scrolled ? "text-[#161616] group-hover:text-[#B39A72]" : "text-white group-hover:text-[#B39A72]"
            }`}
          >
            JUSCELINO DE MACEDO
          </span>
          <span
            className={`text-[9px] sm:text-[10px] tracking-[0.25em] font-sans font-light uppercase transition-colors duration-300 ${
              scrolled ? "text-[#161616]/60" : "text-white/70"
            }`}
          >
            CORRETOR DE IMÓVEIS · CRECI 12.171
          </span>
        </a>

        {/* Center / Right: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-[11px] font-sans tracking-[0.2em] uppercase font-medium transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B39A72] hover:after:w-full after:transition-all after:duration-300 ${
                scrolled
                  ? "text-[#161616]/80 hover:text-[#161616]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Discrete Contact CTA button */}
        <div className="hidden sm:flex items-center">
          <a
            href={PROPERTY_INFO.broker.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-2 px-4 py-2 border text-[11px] font-sans tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
              scrolled
                ? "border-[#161616] text-[#161616] hover:bg-[#161616] hover:text-[#F2EFE9]"
                : "border-white/40 text-white hover:bg-white hover:text-[#161616]"
            }`}
          >
            <span>CONTATO</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          className={`md:hidden p-2 text-xs tracking-widest font-sans uppercase ${
            scrolled ? "text-[#161616]" : "text-white"
          }`}
        >
          {mobileMenuOpen ? "FECHAR" : "MENU"}
        </button>
      </div>

      {/* Mobile dropdown drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161616] text-[#F2EFE9] px-6 py-8 border-t border-white/10 mt-4 space-y-6">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs tracking-[0.25em] uppercase text-white/80 hover:text-[#B39A72] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
            <div className="text-[10px] tracking-[0.2em] text-white/50 uppercase">
              Atendimento Direto
            </div>
            <a
              href={PROPERTY_INFO.broker.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#B39A72] text-[#161616] font-sans font-medium text-xs tracking-[0.2em] uppercase hover:bg-[#D4C3A3] transition-colors"
            >
              Falar com Juscelino
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
