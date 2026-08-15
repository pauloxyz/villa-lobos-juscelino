import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data/propertyData";
import { LightboxModal } from "./LightboxModal";
import { ArchitecturalFrame } from "./ArchitecturalFrame";
import { Expand, Sparkles } from "lucide-react";

export const ArchitecturalGallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  return (
    <section
      id="galeria"
      className="relative w-full bg-[#F2EFE9] text-[#161616] py-16 sm:py-24 lg:py-32 border-t border-[#161616]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] font-sans tracking-[0.25em] uppercase font-semibold text-[#B39A72]">
                02 / REGISTROS DO IMÓVEL
              </span>
              <span className="w-12 h-[1px] bg-[#B39A72]/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-[#161616] tracking-tight">
              Galeria Arquitetônica
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-sans tracking-widest text-[#161616]/60 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#B39A72]" />
            <span>Clique na foto para expandir</span>
          </div>
        </div>

        {/* Mosaic Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`${item.gridSpan} group cursor-pointer relative overflow-hidden bg-[#181715] border border-[#161616]/15 transition-all duration-300 hover:shadow-2xl`}
              onClick={() => setSelectedImageIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImageIndex(index);
                }
              }}
              aria-label={`Visualizar ${item.title}`}
            >
              {/* Frame Container */}
              <div className={`relative w-full ${item.heightClass} overflow-hidden`}>
                <ArchitecturalFrame
                  src={item.imageUrl}
                  alt={item.title}
                  number={item.number}
                  category={item.category}
                  aspectRatioLabel={item.aspectRatio}
                  priority={index < 2}
                />

                {/* Floating Expand Icon (Top Right) */}
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-2 bg-white text-[#161616] shadow-md">
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Bottom Information */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10">
                  <span className="text-[9px] font-sans tracking-[0.22em] text-[#B39A72] uppercase font-semibold block mb-0.5">
                    {item.category}
                  </span>
                  <p className="text-xs sm:text-sm font-serif text-white/95 font-light leading-snug">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Gallery Footer Note */}
        <div className="mt-10 pt-6 border-t border-[#161616]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-sans text-[#161616]/60 tracking-wider gap-3">
          <p className="max-w-xl font-light">
            Apresentação visual conceitual destacando proporções e espacialidade do Edifício Villa Lobos.
          </p>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#B39A72] font-semibold">
            {GALLERY_ITEMS.length} ENQUADRAMENTOS
          </span>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        items={GALLERY_ITEMS}
        currentIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onSelectIndex={(index) => setSelectedImageIndex(index)}
      />
    </section>
  );
};
