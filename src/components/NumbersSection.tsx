import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";

export const NumbersSection: React.FC = () => {
  return (
    <section id="detalhes" className="relative w-full bg-[#161616] text-[#F2EFE9] py-24 sm:py-32 lg:py-40 overflow-hidden">
      
      {/* Subtle architectural vertical grid guidelines */}
      <div className="absolute inset-0 pointer-events-none opacity-5 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-4 sm:grid-cols-4 gap-8">
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Top Section Index */}
        <div className="flex items-center gap-3 mb-16 sm:mb-20">
          <span className="text-[11px] font-sans tracking-[0.28em] uppercase font-semibold text-[#B39A72]">
            03 / SÍNTESE DA OPORTUNIDADE
          </span>
          <span className="w-16 h-[1px] bg-[#B39A72]/40" />
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight text-white leading-tight">
            Os números essenciais do Villa Lobos.
          </h2>
        </div>

        {/* The Numbers Grid: Pure Typography + Space + Lines (NO ICONS, NO CARDS, NO BOXES) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pt-8 border-t border-white/15">
          
          {/* Number 1: 300 m² */}
          <div className="space-y-4 group">
            <div className="space-y-1">
              <span className="text-6xl sm:text-7xl lg:text-8xl font-serif font-light text-white tracking-tight leading-none block transition-colors duration-300 group-hover:text-[#B39A72]">
                300
              </span>
              <span className="text-lg sm:text-xl font-serif text-[#B39A72] font-normal tracking-wide block">
                m²
              </span>
            </div>
            <div className="pt-4 border-t border-white/10 space-y-1">
              <p className="text-[11px] font-sans tracking-[0.2em] uppercase text-white/80 font-medium">
                Área Privativa
              </p>
              <p className="text-xs font-sans text-white/50 font-light">
                Metragem de alto padrão
              </p>
            </div>
          </div>

          {/* Number 2: 04 suítes */}
          <div className="space-y-4 group lg:border-l lg:border-white/15 lg:pl-8">
            <div className="space-y-1">
              <span className="text-6xl sm:text-7xl lg:text-8xl font-serif font-light text-white tracking-tight leading-none block transition-colors duration-300 group-hover:text-[#B39A72]">
                04
              </span>
              <span className="text-lg sm:text-xl font-serif text-[#B39A72] font-normal tracking-wide block">
                suítes
              </span>
            </div>
            <div className="pt-4 border-t border-white/10 space-y-1">
              <p className="text-[11px] font-sans tracking-[0.2em] uppercase text-white/80 font-medium">
                Dormitórios Principais
              </p>
              <p className="text-xs font-sans text-white/50 font-light">
                Privacidade para a família
              </p>
            </div>
          </div>

          {/* Number 3: 03 vagas */}
          <div className="space-y-4 group lg:border-l lg:border-white/15 lg:pl-8">
            <div className="space-y-1">
              <span className="text-6xl sm:text-7xl lg:text-8xl font-serif font-light text-white tracking-tight leading-none block transition-colors duration-300 group-hover:text-[#B39A72]">
                03
              </span>
              <span className="text-lg sm:text-xl font-serif text-[#B39A72] font-normal tracking-wide block">
                vagas
              </span>
            </div>
            <div className="pt-4 border-t border-white/10 space-y-1">
              <p className="text-[11px] font-sans tracking-[0.2em] uppercase text-white/80 font-medium">
                Vagas de Garagem
              </p>
              <p className="text-xs font-sans text-white/50 font-light">
                Conveniência e segurança
              </p>
            </div>
          </div>

          {/* Number 4: R$ 2,5M */}
          <div className="space-y-4 group lg:border-l lg:border-white/15 lg:pl-8">
            <div className="space-y-1">
              <span className="text-5xl sm:text-6xl lg:text-7xl font-serif font-light text-[#B39A72] tracking-tight leading-none block">
                R$ 2,5M
              </span>
              <span className="text-sm font-sans tracking-[0.18em] uppercase text-white/70 block mt-2">
                valor anunciado
              </span>
            </div>
            <div className="pt-4 border-t border-white/10 space-y-1">
              <p className="text-[11px] font-sans tracking-[0.2em] uppercase text-white/80 font-medium">
                {PROPERTY_INFO.price}
              </p>
              <p className="text-xs font-sans text-white/50 font-light">
                Atendimento direto com Juscelino
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
