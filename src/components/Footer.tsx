import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-[#111111] text-[#F2EFE9] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Left: Corretor & Property Legal Tag */}
        <div className="space-y-1">
          <p className="font-serif tracking-widest text-sm text-white uppercase font-light">
            {PROPERTY_INFO.broker.name}
          </p>
          <p className="text-[11px] font-sans text-white/50 tracking-wider">
            {PROPERTY_INFO.broker.role} · CRECI {PROPERTY_INFO.broker.creci} — {PROPERTY_INFO.broker.creciRegion} · {PROPERTY_INFO.broker.location}
          </p>
        </div>

        {/* Center: Property identity */}
        <div className="text-[10px] font-sans tracking-[0.25em] text-[#B39A72] uppercase font-medium">
          EDIFÍCIO VILLA LOBOS · 300 M² · 4 SUÍTES · 3 VAGAS
        </div>

        {/* Right: Conceptual Preview Disclaimer */}
        <div className="text-right">
          <span className="inline-block px-2.5 py-1 border border-white/15 bg-white/5 text-[9px] font-sans tracking-[0.22em] text-white/70 uppercase">
            PRÉVIA CONCEITUAL
          </span>
          <p className="text-[9px] font-sans text-white/40 tracking-wider mt-1">
            Demonstração de Experiência Digital Imobiliária
          </p>
        </div>

      </div>
    </footer>
  );
};
