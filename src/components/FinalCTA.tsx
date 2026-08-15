import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";
import { ArrowRight, MessageSquare } from "lucide-react";

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative w-full bg-[#161616] text-[#F2EFE9] py-24 sm:py-32 lg:py-40 overflow-hidden border-t border-white/10">
      
      {/* Background Architectural Accent Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5 max-w-7xl mx-auto px-6 flex justify-center">
        <div className="w-[1px] h-full bg-white" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8 sm:space-y-10">
        
        {/* Small Top Label */}
        <div className="inline-flex items-center gap-3">
          <span className="w-6 h-[1px] bg-[#B39A72]" />
          <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase text-[#B39A72] font-semibold">
            {PROPERTY_INFO.title}
          </span>
          <span className="w-6 h-[1px] bg-[#B39A72]" />
        </div>

        {/* Big Editorial Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light text-white tracking-tight leading-tight">
          Quer conhecer este imóvel <br />
          <span className="italic text-[#E8E4DB] font-normal">com mais detalhes?</span>
        </h2>

        {/* Text */}
        <p className="text-sm sm:text-base md:text-lg text-white/75 max-w-2xl mx-auto font-light leading-relaxed">
          Entre em contato diretamente com Juscelino para informações sobre disponibilidade e atendimento.
        </p>

        {/* CTA Button */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={PROPERTY_INFO.broker.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B39A72] text-[#161616] font-sans font-semibold text-xs sm:text-sm tracking-[0.22em] uppercase hover:bg-[#D4C3A3] hover:shadow-2xl transition-all duration-300 w-full sm:w-auto group"
          >
            <MessageSquare className="w-4 h-4 text-[#161616]" />
            <span>FALAR COM JUSCELINO</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* WhatsApp Preview Tip */}
        <p className="text-[11px] font-sans tracking-wider text-white/40 max-w-md mx-auto pt-2">
          Atendimento via WhatsApp: <span className="text-white/70">{PROPERTY_INFO.broker.phone}</span>
        </p>

      </div>
    </section>
  );
};
