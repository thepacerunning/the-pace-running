import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Camera,
  CircleHelp,
  Coffee,
  Compass,
  Handshake,
  HeartPulse,
  ImageIcon,
  PlayCircle,
  Sparkles,
  Users,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type StatItem = {
  eyebrow: string;
  title: string;
  description: string;
};

export type BenefitItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ExperienceItem = {
  title: string;
  description: string;
  eyebrow: string;
  image?: string;
  alt?: string;
};

export type PlanItem = {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};

export type GalleryItem = {
  title: string;
  subtitle: string;
  image?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#planos", label: "Planos" },
  { href: "#galeria", label: "Galeria" },
  { href: "#faq", label: "FAQ" },
];

export const heroImages = [
  "/images/the_pace_eventos/paisagem/IMG_9337.jpg",
  "/images/the_pace_eventos/paisagem/DSC_0872.jpg",
  "/images/the_pace_eventos/paisagem/DSC_0866.jpg",
];

export const stats: StatItem[] = [
  {
    eyebrow: "Comunidade em movimento",
    title: "Pessoas conectadas pelo mesmo ritmo",
    description: "Encontros, conversas e uma energia que continua mesmo depois do treino.",
  },
  {
    eyebrow: "Treinos coletivos",
    title: "Rotina com constância e presença",
    description: "Corridas, cafés, resenhas e ativações que criam hábito de um jeito leve.",
  },
  {
    eyebrow: "Experiências presenciais",
    title: "A cidade como extensão da pista",
    description: "Percursos, marcas parceiras e momentos pensados para quem vive o running club.",
  },
  {
    eyebrow: "Conteúdo e conexão",
    title: "Muito além do pace",
    description: "Histórias, registros e curadoria para manter a comunidade próxima todos os dias.",
  },
];

export const benefits: BenefitItem[] = [
  {
    icon: Users,
    title: "Comunidade real",
    description: "Pessoas com ritmos diferentes e a mesma vontade de viver a corrida de forma coletiva.",
  },
  {
    icon: Activity,
    title: "Treinos em grupo",
    description: "Encontros que ajudam a criar constância, disciplina e prazer em correr junto.",
  },
  {
    icon: Sparkles,
    title: "Experiências exclusivas",
    description: "Eventos, ativações e collabs pensadas para deixar a corrida mais memorável.",
  },
  {
    icon: Camera,
    title: "Fotos e registros",
    description: "A comunidade também se encontra nas imagens, nos detalhes e nas memórias compartilhadas.",
  },
  {
    icon: Handshake,
    title: "Parceiros e benefícios",
    description: "Conexão com marcas e iniciativas alinhadas ao estilo de vida da The Pace.",
  },
  {
    icon: HeartPulse,
    title: "Motivação para manter constância",
    description: "Quando a experiência é boa, voltar a correr deixa de depender só da disciplina.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    eyebrow: "Treinos",
    title: "Encontros que transformam a corrida em ponto de encontro",
    description: "Sessões coletivas com ritmo leve, orientação prática e espaço para chegar como você está.",
    image: "/images/the_pace_eventos/marcas/DSC_0735.jpg",
    alt: "Ativação de recuperação em evento da The Pace",
  },
  {
    eyebrow: "Resenha",
    title: "Café, música e conversa depois do esforço",
    description: "A corrida é o início. O que fica é o tempo de qualidade com gente que compartilha o mesmo movimento.",
    image: "/images/the_pace_eventos/marcas/DSC_0805.jpg",
    alt: "Momento de convivência e suporte pós-treino",
  },
  {
    eyebrow: "Ativações",
    title: "Marcas, cidade e comunidade no mesmo circuito",
    description: "Experiências com identidade própria, construídas para gerar memória e fortalecer presença.",
    image: "/images/the_pace_eventos/marcas/DSC_0752.jpg",
    alt: "Marca parceira presente em ativação da The Pace",
  },
];

export const plans: PlanItem[] = [
  {
    title: "Comunidade",
    description: "Para quem quer participar dos encontros, conhecer pessoas novas e viver a energia da The Pace.",
    ctaLabel: "Entrar na comunidade",
    href: "/nossos-links",
  },
  {
    title: "Treinos e eventos",
    description: "Acompanhe os próximos treinos, resenhas, ativações e movimentos presenciais da comunidade.",
    ctaLabel: "Ver nossos links",
    href: "/nossos-links",
  },
  {
    title: "Assessorias parceiras",
    description: "Para quem busca suporte profissional e quer evoluir com mais segurança e consistência.",
    ctaLabel: "Conhecer assessorias",
    href: "/nossos-links",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Treinos ao amanhecer",
    subtitle: "Ponto de encontro, cidade acordando e energia coletiva.",
    image: "/images/the_pace_eventos/paisagem/DSC_0875.jpg",
  },
  {
    title: "Comunidade em presença",
    subtitle: "Rostos, energia e pertencimento em um mesmo frame.",
    image: "/images/the_pace_eventos/paisagem/IMG_9337.jpg",
  },
  {
    title: "Ritmos diferentes, mesma vibe",
    subtitle: "A The Pace acolhe diferentes histórias e momentos da corrida.",
    image: "/images/the_pace_eventos/retrato/IMG_2235.JPG.jpeg",
  },
  {
    title: "Estilo de vida em movimento",
    subtitle: "Treino, cidade e comunidade com linguagem visual própria.",
    image: "/images/the_pace_eventos/retrato/IMG_3101.JPG.jpeg",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Preciso correr bem para participar?",
    answer: "Não. A proposta é acolher diferentes ritmos e fazer da corrida um espaço de encontro, não de comparação.",
  },
  {
    question: "Onde acontecem os treinos?",
    answer: "Os encontros variam conforme a agenda da comunidade. Os pontos e horários são divulgados nos nossos links oficiais.",
  },
  {
    question: "Como entro na comunidade?",
    answer: "O caminho mais rápido é acessar nossos links e acompanhar os próximos movimentos, grupos e canais oficiais.",
  },
  {
    question: "Tem custo para participar?",
    answer: "Algumas experiências podem ter formatos diferentes, mas a proposta da comunidade é manter a entrada simples e acessível.",
  },
  {
    question: "Onde vejo as fotos dos eventos?",
    answer: "Os registros ficam disponíveis na nossa galeria oficial e em canais compartilhados após cada experiência.",
  },
  {
    question: "Posso ir só para conhecer?",
    answer: "Pode. A The Pace é feita para receber quem está chegando e quer sentir o clima antes de dar o próximo passo.",
  },
];

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/theepacee?igsh=YjI1YmEyNWw4d2Vs&utm_source=qr",
    icon: Camera,
  },
  {
    label: "TikTok",
    href: "/nossos-links",
    icon: Compass,
  },
  {
    label: "YouTube",
    href: "/nossos-links",
    icon: PlayCircle,
  },
  {
    label: "Strava",
    href: "/nossos-links",
    icon: ImageIcon,
  },
];

export const footerLinks = [
  ...navItems,
  { href: "/nossos-links", label: "Nossos links" },
];

export const finalCtas = [
  { href: "/nossos-links", label: "Quero fazer parte", icon: ArrowUpRight },
  { href: "https://www.instagram.com/theepacee?igsh=YjI1YmEyNWw4d2Vs&utm_source=qr", label: "Acompanhar no Instagram", icon: Coffee },
];

export const manifestoQuotes = [
  "Cada pessoa tem seu ritmo.",
  "Na The Pace, ninguém corre sozinho.",
  "A corrida é o ponto de partida. O que fica são as conexões.",
];

export const sectionBadges = {
  about: "Sobre a The Pace",
  benefits: "Benefícios",
  experiences: "Experiências",
  plans: "Como participar",
  manifesto: "Manifesto",
  gallery: "Galeria",
  faq: "Perguntas frequentes",
  final: "Comunidade",
  stats: "Destaques",
  hero: "Running club editorial",
  help: CircleHelp,
};
