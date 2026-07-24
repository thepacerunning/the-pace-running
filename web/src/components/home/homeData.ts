import {
  ArrowUpRight,
  Camera,
  CircleHelp,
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

export type MeetingPointInfo = {
  day: string;
  time: string;
  location: string;
  reference: string;
  address: string;
};

export type StravaClubInfo = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};

export type GalleryItem = {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  image?: string;
  alt?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
  linkLabel?: string;
  href?: string;
};

export type FinalCtaItem = {
  label: string;
  href: string;
  ariaLabel: string;
  variant: "primary" | "secondary";
};

export const navItems: NavItem[] = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#encontro", label: "Encontros" },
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

export const meetingPoint: MeetingPointInfo = {
  day: "DOMINGO",
  time: "07H",
  location: "AVENIDA BEIRA RIO",
  reference: "EM FRENTE AO BAR DA ELZA",
  address: "AV. SEN. MOACYR DALLA — COLATINA, ES",
};

export const stravaClub: StravaClubInfo = {
  eyebrow: "Clube oficial",
  title: "The Pace no Strava",
  description:
    "Acompanhe nossos treinos, atividades e quilômetros compartilhados pela comunidade.",
  ctaLabel: "Entrar no clube",
  href: "https://strava.app.link/GAjVc9Z5j4b",
};

export const galleryItems: GalleryItem[] = [
  {
    eyebrow: "Registro 01",
    title: "Treinos ao",
    highlight: "amanhecer",
    subtitle: "Ponto de encontro, cidade acordando e energia coletiva.",
    image: "/images/the_pace_eventos/paisagem/DSC_0875.jpg",
    alt: "Corredores da The Pace se preparando para um treino ao amanhecer.",
  },
  {
    eyebrow: "Registro 02",
    title: "Comunidade em",
    highlight: "presença",
    subtitle: "Rostos, energia e pertencimento em um mesmo frame.",
    image: "/images/the_pace_eventos/paisagem/IMG_9337.jpg",
    alt: "Integrantes da comunidade The Pace reunidos em um encontro ao ar livre.",
  },
  {
    eyebrow: "Registro 03",
    title: "Ritmos diferentes, mesma",
    highlight: "vibe",
    subtitle: "A The Pace acolhe diferentes histórias e momentos da corrida.",
    image: "/images/the_pace_eventos/retrato/IMG_2235.JPG.jpeg",
    alt: "Grupo da The Pace em clima descontraído depois do treino.",
  },
  {
    eyebrow: "Registro 04",
    title: "Estilo de vida em",
    highlight: "movimento",
    subtitle: "Treino, cidade e comunidade com linguagem visual própria.",
    image: "/images/the_pace_eventos/retrato/IMG_3101.JPG.jpeg",
    alt: "Registro editorial da comunidade The Pace em movimento pela cidade.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Preciso correr bem para participar?",
    answer:
      "Não. A The Pace acolhe diferentes ritmos e experiências. Você pode correr, caminhar ou alternar os dois aqui, o encontro vem antes da comparação.",
  },
  {
    question: "Onde acontecem os encontros?",
    answer:
      "Nos encontramos todos os domingos, às 7h, na Avenida Beira Rio, em frente ao Bar da Elza, na Av. Sen. Moacyr Dalla, em Colatina — ES.",
  },
  {
    question: "Como entro na comunidade?",
    answer:
      "Você pode entrar pelo nosso grupo oficial no WhatsApp e acompanhar por lá os próximos encontros, avisos e movimentos da comunidade.",
    linkLabel: "Entrar na comunidade",
    href: "https://chat.whatsapp.com/JqKADGU0NFv1CvVqDh9IPA?mode=gi_t",
  },
  {
    question: "Tem custo para participar?",
    answer:
      "Os encontros abertos da comunidade são gratuitos. Experiências especiais, eventos parceiros ou serviços de assessoria podem ter condições próprias, sempre informadas antecipadamente.",
  },
  {
    question: "Onde encontro as fotos dos eventos?",
    answer:
      "As fotos dos treinos e eventos são publicadas na galeria oficial da The Pace no Pixieset.",
    linkLabel: "Acessar a galeria",
    href: "https://thepacerunning.pixieset.com/",
  },
  {
    question: "Posso ir só para conhecer?",
    answer:
      "Sim. Você pode chegar, conversar com a comunidade, acompanhar o encontro e começar no seu ritmo. Não é necessário já fazer parte do grupo para conhecer.",
  },
];

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/thepacerunning/",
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

export const finalCtas: FinalCtaItem[] = [
  {
    href: "https://chat.whatsapp.com/JqKADGU0NFv1CvVqDh9IPA?mode=gi_t",
    label: "Quero fazer parte",
    ariaLabel: "Entrar na comunidade da The Pace pelo WhatsApp em nova aba",
    variant: "primary",
  },
  {
    href: "https://www.instagram.com/thepacerunning/",
    label: "Acompanhar no Instagram",
    ariaLabel: "Acompanhar a The Pace no Instagram em nova aba",
    variant: "secondary",
  },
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
