import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROPERTY_INFO } from "../data/propertyData";

export const SpatialExperience: React.FC = () => {
  return (
    <section className="relative w-full bg-[#F2EFE9] text-[#161616] py-16 sm:py-24 lg:py-32 border-t border-[#161616]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Top Section Index */}
        <div className="flex items-center gap-3 mb-10 sm:mb-14">
          <span className="text-[11px] font-sans tracking-[0.25em] uppercase font-semibold text-[#B39A72]">
            04 / ESPAÇO & ESCALA
          </span>
          <span className="w-12 h-[1px] bg-[#B39A72]/40" />
        </div>

        {/* Headline and Editorial Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-[#161616] tracking-tight leading-[1.08]">
              Cada ambiente <br />
              merece ser visto <br />
              <span className="italic font-normal text-[#292824]">com calma.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#161616]/75 font-light leading-relaxed">
              Uma apresentação dedicada permite conhecer melhor proporções, acabamentos e detalhes antes mesmo da visita presencial.
            </p>

            <div className="pt-4">
              <a
                href={PROPERTY_INFO.broker.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] uppercase text-[#161616] font-semibold border-b border-[#161616] pb-1 hover:text-[#B39A72] hover:border-[#B39A72] transition-all group"
              >
                <span>FALAR COM O CORRETOR</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Side Architectural Frame with High-Res Photo */}
          <div className="lg:col-span-6">
            <div className="relative border border-[#161616]/15 bg-white p-3 sm:p-4 shadow-xl">
              <div className="relative overflow-hidden aspect-[4/3] bg-[#161616]">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
                  alt="Edifício Villa Lobos — Espaço Interno"
                  className="w-full h-full object-cover filter brightness-[0.95] hover:scale-[1.02] transition-transform duration-700"
                />
              </div>

              {/* Minimal caption footer inside frame */}
              <div className="pt-3 flex items-center justify-between text-[10px] font-sans tracking-widest text-[#161616]/60 uppercase">
                <span>EDIFÍCIO VILLA LOBOS</span>
                <span className="text-[#B39A72] font-semibold">300 M² PRIVATIVOS</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
