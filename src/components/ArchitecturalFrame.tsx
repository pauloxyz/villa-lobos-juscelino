import React, { useState } from "react";

interface ArchitecturalFrameProps {
  src?: string;
  alt: string;
  number?: string;
  category?: string;
  aspectRatioLabel?: string;
  className?: string;
  priority?: boolean;
}

export const ArchitecturalFrame: React.FC<ArchitecturalFrameProps> = ({
  src,
  alt,
  number = "01",
  category = "REGISTRO VISUAL",
  aspectRatioLabel = "16:9",
  className = "w-full h-full",
  priority = false,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full h-full bg-[#181715] overflow-hidden select-none flex items-center justify-center ${className}`}>
      
      {/* Real / Curated Image Layer */}
      {src && !hasError && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setImageLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.02] filter brightness-[0.92] group-hover:brightness-100 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Editorial Architectural Plate (Visible while loading or if image is missing) */}
      <div
        className={`absolute inset-0 flex flex-col justify-between p-6 sm:p-8 bg-[#181715] transition-opacity duration-500 ${
          imageLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {/* Subtle geometric drafting guidelines */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`arch-grid-${number}`} width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#arch-grid-${number})`} />
          </svg>
        </div>

        {/* Framing corner crosshairs */}
        <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-[#B39A72]/40" />
        <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-[#B39A72]/40" />
        <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-[#B39A72]/40" />
        <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-[#B39A72]/40" />

        {/* Top Plate Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#B39A72] font-semibold uppercase">
              {number}
            </span>
            <span className="w-4 h-[1px] bg-[#B39A72]/40" />
            <span className="text-[9px] font-sans tracking-[0.2em] text-white/50 uppercase">
              {category}
            </span>
          </div>
          <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
            {aspectRatioLabel}
          </span>
        </div>

        {/* Center Minimal Monogram */}
        <div className="relative z-10 my-auto text-center space-y-2 py-6">
          <div className="inline-flex items-center justify-center w-12 h-12 border border-white/10 text-white/40">
            <span className="font-serif text-lg tracking-widest text-[#B39A72]/70 font-light">
              VL
            </span>
          </div>
          <p className="text-[10px] font-sans tracking-[0.25em] text-white/60 uppercase">
            EDIFÍCIO VILLA LOBOS
          </p>
        </div>

        {/* Bottom Plate Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[9px] font-sans tracking-[0.2em] text-white/40 uppercase">
          <span>REGISTRO DO IMÓVEL</span>
          <span className="text-[#B39A72]/70">300 M² · 4 SUÍTES</span>
        </div>
      </div>
    </div>
  );
};
