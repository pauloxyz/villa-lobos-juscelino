import React, { useEffect, useCallback } from "react";
import type { GalleryItem } from "../data/propertyData";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = currentIndex !== null;
  const currentItem = currentIndex !== null ? items[currentIndex] : null;

  const handlePrev = useCallback(() => {
    if (currentIndex !== null) {
      const prevIndex = (currentIndex - 1 + items.length) % items.length;
      onSelectIndex(prevIndex);
    }
  }, [currentIndex, items.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex !== null) {
      const nextIndex = (currentIndex + 1) % items.length;
      onSelectIndex(nextIndex);
    }
  }, [currentIndex, items.length, onSelectIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/98 backdrop-blur-md animate-in fade-in duration-200 select-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de Fotografia"
    >
      {/* Top Header Controls */}
      <div
        className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-20 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-sans tracking-[0.25em] text-[#B39A72] uppercase font-semibold">
            {currentItem.number} / {String(items.length).padStart(2, "0")}
          </span>
          <span className="w-4 h-[1px] bg-white/20" />
          <span className="text-xs font-sans tracking-[0.2em] text-white/70 uppercase hidden sm:inline-block">
            {currentItem.title}
          </span>
        </div>

        <button
          onClick={onClose}
          type="button"
          aria-label="Fechar visualizador"
          className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] uppercase text-white/80 hover:text-white transition-colors p-2 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B39A72]"
        >
          <span className="hidden sm:inline">FECHAR</span>
          <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
        </button>
      </div>

      {/* Navigation Arrows */}
      {items.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            type="button"
            aria-label="Anterior"
            className="absolute left-3 sm:left-6 z-20 p-2 sm:p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 transition-all rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B39A72]"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            type="button"
            aria-label="Próximo"
            className="absolute right-3 sm:right-6 z-20 p-2 sm:p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 transition-all rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B39A72]"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </>
      )}

      {/* Center Image Container */}
      <div
        className="relative max-w-5xl max-h-[82vh] w-full px-4 sm:px-8 flex flex-col items-center justify-center z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border border-white/10 shadow-2xl bg-black overflow-hidden flex items-center justify-center">
          <img
            src={currentItem.imageUrl}
            alt={currentItem.title}
            className="max-h-[72vh] max-w-full w-auto object-contain mx-auto"
          />
        </div>

        {/* Bottom Caption */}
        <div className="mt-4 text-center max-w-xl px-4">
          <p className="text-xs sm:text-sm font-sans tracking-wide text-white/90 font-light">
            {currentItem.title}
          </p>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#B39A72] mt-1 font-mono">
            {currentItem.category} · PROPORÇÃO {currentItem.aspectRatio}
          </p>
        </div>
      </div>
    </div>
  );
};
