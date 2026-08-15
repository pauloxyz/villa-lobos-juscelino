import React, { useState } from "react";
import { Info, X } from "lucide-react";

export const ConceptualBadge: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        type="button"
        aria-label="Ver informações da prévia conceitual"
        className="fixed bottom-4 left-4 z-40 p-2.5 bg-[#161616]/90 border border-white/20 text-[#B39A72] shadow-2xl backdrop-blur-md hover:bg-[#161616] transition-all"
      >
        <Info className="w-3.5 h-3.5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs bg-[#161616]/95 border border-white/15 text-[#F2EFE9] p-3 shadow-2xl backdrop-blur-md text-[10px] font-sans flex items-start justify-between gap-3">
      <div className="space-y-0.5">
        <div className="flex items-center gap-1.5 text-[#B39A72] font-semibold tracking-wider uppercase text-[9px]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B39A72] animate-ping" />
          PRÉVIA CONCEITUAL
        </div>
        <p className="text-white/70 font-light leading-snug">
          Demonstração de apresentação digital para imóvel de alto ticket.
        </p>
      </div>
      <button
        onClick={() => setCollapsed(true)}
        type="button"
        aria-label="Minimizar aviso"
        className="text-white/40 hover:text-white transition-colors p-0.5"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
