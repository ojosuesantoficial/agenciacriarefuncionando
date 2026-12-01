import type { BusinessCategory } from "@/data/site";

export type PromptDemoKind = "watch" | "restaurant" | "soda" | "designer" | "northline" | "luxonn" | "agency" | "travel";

export interface PromptDemoSite {
  slug: string;
  brand: string;
  title: string;
  category: BusinessCategory;
  kind: PromptDemoKind;
  description: string;
  eyebrow: string;
  accent: string;
  surface: string;
  text: string;
  media?: string;
}

export const PROMPT_DEMOS: PromptDemoSite[] = [
  {
    slug: "maison-horlogerie",
    brand: "Maison Horlogerie",
    title: "O tempo é uma obra de arte.",
    category: "E-commerce",
    kind: "watch",
    description: "Uma maison de alta relojoaria com coleções que entram em cena com scroll, partículas e trocas de atmosfera.",
    eyebrow: "The pinnacle of Swiss watchmaking",
    accent: "#d4a95f",
    surface: "#050505",
    text: "#ffffff",
    media: "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_bg_watch.mp4",
  },
  {
    slug: "basilico",
    brand: "Basilico",
    title: "Experiências culinárias excepcionais.",
    category: "Restaurante",
    kind: "restaurant",
    description: "Alta gastronomia em uma experiência cinematográfica com pratos em destaque, menu modal e reserva de mesa.",
    eyebrow: "Fine dining · Curitiba",
    accent: "#d9a35f",
    surface: "#070707",
    text: "#ffffff",
    media: "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/restaurant_bg.png",
  },
  {
    slug: "soda",
    brand: "Soda",
    title: "Pure Zero Refreshment.",
    category: "Restaurante",
    kind: "soda",
    description: "Uma bebida zero açúcar apresentada em uma experiência 3D interativa, com sabores que respondem ao cursor e uma lata que acompanha o olhar.",
    eyebrow: "Premium beverage · Zero compromise",
    accent: "#fbcfe8",
    surface: "#011411",
    text: "#ffffff",
  },
  {
    slug: "zedian",
    brand: "ZEDIAN.",
    title: "Experiências digitais com intenção.",
    category: "Designers",
    kind: "designer",
    description: "Um portfólio de designer com cartão de identificação arrastável, pilha de trabalhos 3D e transições de física suave.",
    eyebrow: "UX/UI designer · Portfolio",
    accent: "#00df8f",
    surface: "#0d1116",
    text: "#ffffff",
  },
  {
    slug: "northline-commercial",
    brand: "NORTHLINE",
    title: "Espaços que inspiram sucesso.",
    category: "Imobiliária",
    kind: "northline",
    description: "Uma imobiliária comercial premium com hero em vídeo, propriedades em glassmorphism e revelações elegantes por scroll.",
    eyebrow: "Premium spaces · Prime locations",
    accent: "#d4af37",
    surface: "#0b0e14",
    text: "#ffffff",
    media: "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/real_estate_bg_hero_1.mp4",
  },
  {
    slug: "luxonn",
    brand: "LUXONN",
    title: "Luxo, redefinido.",
    category: "Imobiliária",
    kind: "luxonn",
    description: "Arquitetura, localização e movimento em uma vitrine de residências com vídeo, cartões flutuantes e scroll horizontal.",
    eyebrow: "Luxury residences · Global collection",
    accent: "#d4a95f",
    surface: "#050505",
    text: "#ffffff",
    media: "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_bg_video_real_estate.mp4",
  },
  {
    slug: "oynta",
    brand: "OYNTA",
    title: "Criamos soluções digitais inteligentes.",
    category: "Designers",
    kind: "agency",
    description: "Um estúdio de experiências com fundo líquido WebGL simulado, carrossel de projetos empilhados e marquee contínuo.",
    eyebrow: "Digital experience studio",
    accent: "#3b82f6",
    surface: "#0d0d0d",
    text: "#ffffff",
  },
  {
    slug: "wanderly",
    brand: "Wanderly",
    title: "Viaje além do comum.",
    category: "Turismo",
    kind: "travel",
    description: "Uma experiência de viagens com hero cinematográfico, destinos em bento grid, modal de descoberta e planejador de viagem.",
    eyebrow: "Explore the world",
    accent: "#ffc857",
    surface: "#0a1a14",
    text: "#ffffff",
  },
];
