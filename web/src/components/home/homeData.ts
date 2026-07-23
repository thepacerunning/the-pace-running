import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Camera,
  CircleHelp,
  Coffee,
  Compass,
  ImageIcon,
  PlayCircle,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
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

export const heroImage = "/images/the_pace_eventos/paisagem/DSC_0872.jpg";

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
    description:
      "Entre no grupo oficial, acompanhe os encontros e conecte-se com quem vive a corrida no mesmo ritmo.",
    ctaLabel: "Entrar na comunidade",
    href: "https://chat.whatsapp.com/JqKADGU0NFv1CvVqDh9IPA?mode=gi_t",
  },
  {
    title: "Treinos e eventos",
    description:
      "Confira os próximos treinos, eventos, fotos e todos os canais oficiais da The Pace.",
    ctaLabel: "Ver nossos links",
    href: "https://www.thepacerunning.com.br/nossos-links",
  },
  {
    title: "Assessoria esportiva",
    description:
      "Treine com acompanhamento profissional e evolua com mais segurança, estratégia e consistência.",
    ctaLabel: "Conhecer a assessoria",
    href: "https://wa.me/5527996346095",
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
