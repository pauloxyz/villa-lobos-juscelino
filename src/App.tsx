import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FirstTransition } from "./components/FirstTransition";
import { ArchitecturalGallery } from "./components/ArchitecturalGallery";
import { NumbersSection } from "./components/NumbersSection";
import { SpatialExperience } from "./components/SpatialExperience";
import { PositioningBreak } from "./components/PositioningBreak";
import { LocationSection } from "./components/LocationSection";
import { BrokerSection } from "./components/BrokerSection";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { ConceptualBadge } from "./components/ConceptualBadge";

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#161616] flex flex-col antialiased selection:bg-[#B39A72] selection:text-white">
      {/* Navigation Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero cinematográfico */}
        <Hero />

        {/* 01 / Villa Lobos — 300 m² para viver com outra escala */}
        <FirstTransition />

        {/* 02 / Galeria Arquitetônica (Mosaic Asymmetric Grid + Lightbox) */}
        <ArchitecturalGallery />

        {/* 03 / "Os Números" (Charcoal section with sculptural typography) */}
        <NumbersSection />

        {/* 04 / Experiência do Imóvel (Ambientes & Proporções) */}
        <SpatialExperience />

        {/* Quebra de Posicionamento ("Um imóvel desse padrão não precisa caber em um único post") */}
        <PositioningBreak />

        {/* 05 / Localização (Renato Gonçalves, Barreiras — BA) */}
        <LocationSection />

        {/* Sobre o Corretor Responsável (Juscelino de Macedo, CRECI 12.171) */}
        <BrokerSection />

        {/* CTA Final com link direto para WhatsApp */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Discrete Floating Conceptual Badge */}
      <ConceptualBadge />
    </div>
  );
};

export default App;
