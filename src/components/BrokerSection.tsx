import React from "react";
import { PROPERTY_INFO } from "../data/propertyData";
import { ArrowUpRight, MessageSquare } from "lucide-react";

export const BrokerSection: React.FC = () => {
  return (
    <section id="contato" className="relative w-full bg-[#F2EFE9] text-[#161616] py-20 sm:py-28 lg:py-32 border-t border-[#161616]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Editorial Broker Frame */}
        <div className="max-w-4xl mx-auto border border-[#161616]/15 bg-white p-8 sm:p-12 lg:p-16 shadow-lg">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            
            {/* Left: Minimalist Monogram Emblem (avoiding generic stock photo of a random person) */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start justify-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 border border-[#161616] bg-[#161616] text-[#F2EFE9] flex flex-col items-center justify-center p-4 text-center">
                <span className="font-serif text-2xl sm:text-3xl font-light tracking-widest text-[#B39A72]">
                  JM
                </span>
                <span className="text-[8px] font-sans tracking-[0.25em] text-white/60 uppercase mt-1">
                  IMÓVEIS
                </span>
              </div>
            </div>

            {/* Right: Editorial Professional Details */}
            <div className="md:col-span-8 space-y-6 text-center md:text-left">
              
              <div>
                <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.28em] text-[#B39A72] uppercase font-semibold block mb-2">
                  CORRETOR RESPONSÁVEL
                </span>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-[#161616] tracking-tight">
                  Juscelino <br className="hidden sm:inline" />
                  <span className="italic font-normal">de Macedo</span>
                </h3>
              </div>

              {/* Credentials & Registry */}
              <div className="space-y-1.5 text-xs sm:text-sm font-sans text-[#161616]/75">
                <p className="font-medium tracking-wide text-[#161616]">
                  {PROPERTY_INFO.broker.role}
                </p>
                <p className="tracking-wider">
                  CRECI {PROPERTY_INFO.broker.creci} — {PROPERTY_INFO.broker.creciRegion}
                </p>
                <p className="tracking-wider text-[#161616]/60">
                  {PROPERTY_INFO.broker.location}
                </p>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="pt-4 border-t border-[#161616]/10 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                <a
                  href={PROPERTY_INFO.broker.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#161616] text-[#F2EFE9] text-xs font-sans tracking-[0.2em] uppercase font-semibold hover:bg-[#B39A72] hover:text-[#161616] transition-colors w-full sm:w-auto justify-center group"
                >
                  <MessageSquare className="w-4 h-4 text-[#B39A72] group-hover:text-[#161616]" />
                  <span>{PROPERTY_INFO.broker.phone}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <span className="text-[10px] font-sans tracking-widest text-[#161616]/50 uppercase hidden lg:inline">
                  ATENDIMENTO DIRETO VIA WHATSAPP
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
