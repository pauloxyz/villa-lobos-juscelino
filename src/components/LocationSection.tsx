import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";
import { MapPin, Compass } from "lucide-react";

export const LocationSection: React.FC = () => {
  return (
    <section id="localizacao" className="relative w-full bg-[#F2EFE9] text-[#161616] py-16 sm:py-24 lg:py-32 border-t border-[#161616]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Top Section Index */}
        <div className="flex items-center gap-3 mb-10 sm:mb-14">
          <span className="text-[11px] font-sans tracking-[0.25em] uppercase font-semibold text-[#B39A72]">
            05 / LOCALIZAÇÃO
          </span>
          <span className="w-12 h-[1px] bg-[#B39A72]/40" />
        </div>

        {/* Grid Layout: Location Title & Editorial Cartography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left: Location Headlines */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-sans tracking-[0.22em] text-[#161616]/50 uppercase block mb-2">
                BAIRRO & MUNICÍPIO
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-[#161616] tracking-tight uppercase leading-none">
                {PROPERTY_INFO.neighborhood}
              </h2>
              <p className="text-xl sm:text-2xl font-serif text-[#B39A72] italic font-normal mt-2">
                {PROPERTY_INFO.city} — {PROPERTY_INFO.state}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#161616]/75 font-light leading-relaxed">
              Edifício Villa Lobos situado no bairro Renato Gonçalves em Barreiras — BA.
            </p>

            <div className="pt-4 border-t border-[#161616]/15 space-y-3">
              <div className="flex items-center gap-3 text-xs font-sans tracking-wider text-[#161616]/80 uppercase">
                <MapPin className="w-4 h-4 text-[#B39A72]" />
                <span>Edifício Villa Lobos</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-sans tracking-wider text-[#161616]/80 uppercase">
                <Compass className="w-4 h-4 text-[#B39A72]" />
                <span>Renato Gonçalves · Barreiras (BA)</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] font-sans text-[#161616]/50 italic">
              * Informações detalhadas de acesso fornecidas sob consulta direta com o corretor responsável.
            </div>
          </div>

          {/* Right: Architectural Cartographic Canvas */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#161616]/20 bg-[#161616] text-white p-6 sm:p-10 shadow-xl overflow-hidden min-h-[340px] sm:min-h-[400px] flex flex-col justify-between">
              
              {/* Abstract Cartographic Geometric Grid Overlay */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="carto-grid-loc" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="0.75" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#carto-grid-loc)" />
                </svg>
              </div>

              {/* Abstract Radial Radar Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#B39A72]/20 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-white/10 pointer-events-none" />

              {/* Top Map Card Header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#B39A72] animate-pulse" />
                  <span className="text-[10px] sm:text-xs font-sans tracking-[0.25em] text-white/80 uppercase">
                    REFERÊNCIA GEOGRÁFICA
                  </span>
                </div>
                <span className="text-[10px] font-mono text-white/40 tracking-wider">
                  BARREIRAS / BA
                </span>
              </div>

              {/* Center Pin Marker */}
              <div className="relative z-10 my-auto py-6 text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#B39A72]/15 border border-[#B39A72] text-[#B39A72] mb-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-white uppercase tracking-wider font-light">
                  {PROPERTY_INFO.neighborhood}
                </h3>
                <p className="text-xs font-sans text-white/60 tracking-widest uppercase">
                  {PROPERTY_INFO.city} — {PROPERTY_INFO.state}
                </p>
              </div>

              {/* Bottom Card Controls */}
              <div className="relative z-10 pt-4 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[10px] font-sans tracking-widest text-white/50 gap-2 uppercase">
                <span>LOCALIZAÇÃO</span>
                <span className="text-[#B39A72]">VISITAS MEDIANTE AGENDAMENTO</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
