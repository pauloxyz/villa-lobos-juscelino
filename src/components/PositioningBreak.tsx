import React from "react";

export const PositioningBreak: React.FC = () => {
  return (
    <section className="relative w-full min-h-[460px] sm:min-h-[540px] flex items-center justify-center overflow-hidden bg-[#161616] text-[#F2EFE9] py-20 sm:py-28 border-t border-b border-white/10">
      
      {/* Background Architectural Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=85"
          alt="Textura e materialidade arquitetônica"
          className="w-full h-full object-cover object-center filter brightness-[0.32] contrast-[1.1] transform scale-[1.01]"
        />
        <div className="absolute inset-0 bg-[#141414]/75 backdrop-blur-[1px]" />
      </div>

      {/* Decorative subtle vertical guide lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex justify-between">
        <div className="w-[1px] h-full bg-white" />
        <div className="w-[1px] h-full bg-white" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6 sm:space-y-8">
        
        {/* Subtle Identification Tag */}
        <div className="inline-flex items-center gap-3">
          <span className="w-6 h-[1px] bg-[#B39A72]" />
          <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase text-[#B39A72] font-semibold">
            VALOR DA APRESENTAÇÃO
          </span>
          <span className="w-6 h-[1px] bg-[#B39A72]" />
        </div>

        {/* Central Core Statement */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-white tracking-tight leading-[1.15] uppercase">
          UM IMÓVEL DESSE PADRÃO <br />
          <span className="italic text-[#E8E4DB] font-normal">NÃO PRECISA CABER</span> <br />
          EM UM ÚNICO POST.
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
          Uma apresentação dedicada permite que o interessado conheça a oportunidade em seu próprio ritmo antes do contato com o corretor.
        </p>

      </div>
    </section>
  );
};
