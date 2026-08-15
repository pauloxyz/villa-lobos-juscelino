import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";

export const FirstTransition: React.FC = () => {
  return (
    <section id="imovel" className="relative w-full bg-[#F2EFE9] text-[#161616] py-20 sm:py-28 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Index Indicator */}
        <div className="flex items-center gap-3 mb-10 sm:mb-14">
          <span className="text-[11px] font-sans tracking-[0.25em] uppercase font-semibold text-[#B39A72]">
            01 / VILLA LOBOS
          </span>
          <span className="w-12 h-[1px] bg-[#B39A72]/40" />
        </div>

        {/* Main Grid: Headline & Side Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Headline */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-light tracking-tight text-[#161616] leading-[1.05]">
              300 m² para viver <br />
              <span className="italic font-normal text-[#292824]">com outra escala.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#161616]/70 max-w-xl font-light leading-relaxed pt-2">
              Uma apresentação digital concebida para revelar a dimensão, a fluidez e a elegância de um imóvel único no Renato Gonçalves.
            </p>
          </div>

          {/* Side Editorial Info */}
          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[#161616]/15 lg:pl-10">
            <div>
              <span className="text-[10px] font-sans tracking-[0.25em] text-[#161616]/50 uppercase block">
                EMPREENDIMENTO
              </span>
              <p className="text-lg sm:text-xl font-serif text-[#161616] font-medium tracking-wide mt-1 uppercase">
                {PROPERTY_INFO.buildingName}
              </p>
              <p className="text-xs font-sans text-[#161616]/65 tracking-wider uppercase mt-0.5">
                {PROPERTY_INFO.neighborhood} · {PROPERTY_INFO.city} — {PROPERTY_INFO.state}
              </p>
            </div>

            <div className="pt-6 border-t border-[#161616]/10">
              <span className="text-[10px] font-sans tracking-[0.25em] text-[#161616]/50 uppercase block mb-2">
                RESUMO TÉCNICO
              </span>
              <div className="flex flex-wrap items-center gap-4 text-xs font-sans tracking-widest text-[#161616]/80 uppercase">
                <span className="font-semibold">{PROPERTY_INFO.area}</span>
                <span className="text-[#B39A72]">·</span>
                <span className="font-semibold">{PROPERTY_INFO.suites}</span>
                <span className="text-[#B39A72]">·</span>
                <span className="font-semibold">{PROPERTY_INFO.parking}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sculptural Big Numbers (No Cards - Pure Typography & Minimalist Lines) */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-[#161616]/15 grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-16">
          
          <div className="space-y-2 group">
            <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-light text-[#161616] tracking-tight block transition-transform duration-500 group-hover:translate-x-1">
              300
            </span>
            <div className="flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#B39A72]" />
              <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#161616]/70 font-medium">
                Metros quadrados de área
              </p>
            </div>
          </div>

          <div className="space-y-2 group">
            <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-light text-[#161616] tracking-tight block transition-transform duration-500 group-hover:translate-x-1">
              04
            </span>
            <div className="flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#B39A72]" />
              <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#161616]/70 font-medium">
                Suítes principais
              </p>
            </div>
          </div>

          <div className="space-y-2 group">
            <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-light text-[#161616] tracking-tight block transition-transform duration-500 group-hover:translate-x-1">
              03
            </span>
            <div className="flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#B39A72]" />
              <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#161616]/70 font-medium">
                Vagas de garagem
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
