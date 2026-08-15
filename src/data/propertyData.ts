export interface PropertyData {
  title: string;
  subtitle: string;
  buildingName: string;
  neighborhood: string;
  city: string;
  state: string;
  price: string;
  priceRaw: number;
  area: string;
  suites: string;
  parking: string;
  broker: {
    name: string;
    role: string;
    creci: string;
    creciRegion: string;
    phone: string;
    whatsappRaw: string;
    whatsappFormatted: string;
    whatsappUrl: string;
    defaultMessage: string;
    location: string;
  };
}

export const PROPERTY_INFO: PropertyData = {
  title: "EDIFÍCIO VILLA LOBOS",
  subtitle: "Apresentação Digital Exclusiva",
  buildingName: "Edifício Villa Lobos",
  neighborhood: "Renato Gonçalves",
  city: "Barreiras",
  state: "BA",
  price: "R$ 2.500.000",
  priceRaw: 2500000,
  area: "300 m²",
  suites: "4 suítes",
  parking: "3 vagas",
  broker: {
    name: "Juscelino de Macedo",
    role: "Corretor de Imóveis",
    creci: "12.171",
    creciRegion: "9ª Região",
    phone: "(77) 99993-8000",
    whatsappRaw: "5577999938000",
    whatsappFormatted: "(77) 99993-8000",
    whatsappUrl: "https://wa.me/5577999938000?text=Ol%C3%A1%2C%20Juscelino.%20Vi%20a%20apresenta%C3%A7%C3%A3o%20do%20Villa%20Lobos%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20im%C3%B3vel.",
    defaultMessage: "Olá, Juscelino. Vi a apresentação do Villa Lobos e gostaria de mais informações sobre o imóvel.",
    location: "Barreiras — BA",
  },
};

export interface GalleryItem {
  id: string;
  number: string;
  category: string;
  title: string;
  aspectRatio: string;
  imageUrl: string;
  gridSpan: string;
  heightClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "foto-01",
    number: "01",
    category: "REGISTRO 01",
    title: "Living Principal e Integração Espacial",
    aspectRatio: "16:9",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
    gridSpan: "lg:col-span-7",
    heightClass: "h-[340px] sm:h-[460px] lg:h-[560px]",
  },
  {
    id: "foto-02",
    number: "02",
    category: "REGISTRO 02",
    title: "Detalhe de Marcenaria e Acabamentos",
    aspectRatio: "3:4",
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    gridSpan: "lg:col-span-5",
    heightClass: "h-[340px] sm:h-[460px] lg:h-[560px]",
  },
  {
    id: "foto-03",
    number: "03",
    category: "REGISTRO 03",
    title: "Área Social e Convivência com Luz Natural",
    aspectRatio: "4:5",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    gridSpan: "lg:col-span-5",
    heightClass: "h-[340px] sm:h-[440px] lg:h-[500px]",
  },
  {
    id: "foto-04",
    number: "04",
    category: "REGISTRO 04",
    title: "Enquadramento Panorâmico dos Ambientes",
    aspectRatio: "16:9",
    imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85",
    gridSpan: "lg:col-span-7",
    heightClass: "h-[340px] sm:h-[440px] lg:h-[500px]",
  },
  {
    id: "foto-05",
    number: "05",
    category: "REGISTRO 05",
    title: "Dimensões da Suíte Principal",
    aspectRatio: "16:9",
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    gridSpan: "lg:col-span-6",
    heightClass: "h-[320px] sm:h-[420px] lg:h-[460px]",
  },
  {
    id: "foto-06",
    number: "06",
    category: "REGISTRO 06",
    title: "Composição e Estrutura da Cozinha",
    aspectRatio: "16:9",
    imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
    gridSpan: "lg:col-span-6",
    heightClass: "h-[320px] sm:h-[420px] lg:h-[460px]",
  },
  {
    id: "foto-07",
    number: "07",
    category: "REGISTRO 07",
    title: "Visão Panorâmica da Escala do Apartamento",
    aspectRatio: "21:9",
    imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85",
    gridSpan: "lg:col-span-12",
    heightClass: "h-[360px] sm:h-[500px] lg:h-[600px]",
  },
];
