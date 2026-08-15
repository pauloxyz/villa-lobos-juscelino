import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";
import { ArrowDown, ArrowRight } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section
      id="topo"
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#141414] text-[#F2EFE9] pt-24 pb-12 sm:pb-16"
    >
      {/* Background Architectural Hero Image (Full bleed, cinematic scale) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2560&q=90"
          alt="Edifício Villa Lobos — Renato Gonçalves, Barreiras BA"
          className="w-full h-full object-cover object-center transform scale-[1.01] filter brightness-[0.72] contrast-[1.06]"
          loading="eager"
          // @ts-expect-error fetchpriority is a modern HTML attribute
          fetchpriority="high"
        />

        {/* Editorial Vignette & Contrast Gradients for Superior Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/30 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/60 via-transparent to-transparent" />
      </div>

      {/* Top Editorial Label */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 pt-8 sm:pt-12">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[1px] bg-[#B39A72]" />
          <p className="text-[10px] sm:text-[11px] font-sans tracking-[0.28em] uppercase text-[#B39A72] font-semibold">
            JUSCELINO DE MACEDO · IMÓVEIS ALTO PADRÃO
          </p>
        </div>
      </div>

      {/* Center / Bottom Cinematic Typography */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 mt-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          
          {/* Main Title & Location */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-6">
            <div className="inline-block">
              <span className="text-[11px] sm:text-xs font-sans tracking-[0.25em] uppercase text-white/70 block mb-2">
                APRESENTAÇÃO EXCLUSIVA
              </span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light text-white tracking-tight leading-[0.95] uppercase">
                EDIFÍCIO <br />
                <span className="italic font-normal text-[#E8E4DB]">VILLA LOBOS</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-white/85 text-sm sm:text-base font-sans tracking-wide">
              <span className="font-light text-white/90">
                {PROPERTY_INFO.neighborhood}
              </span>
              <span className="text-[#B39A72]">·</span>
              <span className="font-light text-white/70">
                {PROPERTY_INFO.city} — {PROPERTY_INFO.state}
              </span>
            </div>
          </div>

          {/* Key Specs Composition & Price */}
          <div className="lg:col-span-4 flex flex-col justify-end space-y-6 lg:border-l lg:border-white/20 lg:pl-8">
            {/* Specs typographic composition */}
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-sans tracking-[0.2em] text-white/90 uppercase">
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-serif text-white font-medium">300 M²</span>
                <span className="text-[9px] sm:text-[10px] text-white/60 tracking-widest">ÁREA PRIVATIVA</span>
              </div>
              <span className="text-white/30 font-light text-xl">/</span>
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-serif text-white font-medium">4 SUÍTES</span>
                <span className="text-[9px] sm:text-[10px] text-white/60 tracking-widest">DORMITÓRIOS</span>
              </div>
              <span className="text-white/30 font-light text-xl">/</span>
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-serif text-white font-medium">3 VAGAS</span>
                <span className="text-[9px] sm:text-[10px] text-white/60 tracking-widest">GARAGEM</span>
              </div>
            </div>

            {/* Price Row */}
            <div className="pt-4 border-t border-white/15">
              <span className="text-[10px] font-sans tracking-[0.22em] text-white/60 uppercase block">
                VALOR ANUNCIADO
              </span>
              <p className="text-2xl sm:text-3xl font-serif text-[#B39A72] font-normal tracking-tight mt-0.5">
                {PROPERTY_INFO.price}
              </p>
            </div>
          </div>
        </div>

        {/* CTAs Row */}
        <div className="mt-10 sm:mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 w-full sm:w-auto">
            <a
              href="#imovel"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F2EFE9] text-[#161616] text-xs font-sans tracking-[0.2em] uppercase font-semibold hover:bg-white hover:shadow-lg transition-all duration-300 group w-full sm:w-auto text-center"
            >
              <span>CONHECER O IMÓVEL</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROPERTY_INFO.broker.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs font-sans tracking-[0.2em] uppercase text-white/80 hover:text-[#B39A72] transition-colors py-2 group w-full sm:w-auto text-center"
            >
              <span>FALAR COM JUSCELINO</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.25em] text-white/40 uppercase">
            <span>SCROLL PARA EXPLORAR</span>
            <span className="w-8 h-[1px] bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};
