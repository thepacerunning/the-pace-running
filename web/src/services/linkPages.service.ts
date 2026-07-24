import { linkPageBySlugQuery } from "@/lib/sanity.queries";
import { fetchSanityQuery, hasSanityEnv } from "@/lib/sanity.client";
import type { LinkPage } from "@/types/linkPage";

const mockPages: LinkPage[] = [
  {
    title: "The Pace Links",
    slug: "links",
    subtitle: "Seleção editorial",
    description: "Entradas principais do universo The Pace com curadoria visual e editorial.",
    themeColor: "#E96F2F",
    isActive: true,
    socialLinks: {
      instagram: "https://instagram.com/thepace",
      tiktok: "https://tiktok.com/@thepace",
      youtube: "https://youtube.com/@thepace",
    },
    links: [
      {
        label: "Instagram",
        url: "https://instagram.com",
        description: "Bastidores, drop de conteúdo e comunidade.",
        isActive: true,
        order: 1,
      },
      {
        label: "Clube de corrida",
        url: "/club",
        description: "Treinos, encontros e calendário.",
        isActive: true,
        order: 2,
      },
      {
        label: "Assessoria",
        url: "/acessoria",
        description: "Acompanhamento e performance.",
        isActive: true,
        order: 3,
      },
    ],
  },
  {
    title: "The Pace Club",
    slug: "club",
    subtitle: "Corrida em comunidade",
    description: "Uma página dedicada ao clube, aos encontros e ao ritmo coletivo.",
    themeColor: "#B8FF6A",
    isActive: true,
    socialLinks: {
      instagram: "https://instagram.com/thepaceclub",
    },
    links: [
      {
        label: "Agenda de treinos",
        url: "https://example.com/agenda",
        description: "Confira os próximos encontros.",
        isActive: true,
        order: 1,
      },
      {
        label: "Local de encontro",
        url: "https://maps.google.com",
        description: "Mapa e horário.",
        isActive: true,
        order: 2,
      },
    ],
  },
  {
    title: "The Pace Assessoria",
    slug: "acessoria",
    subtitle: "Treino orientado",
    description: "Base provisória para a página de assessoria esportiva.",
    themeColor: "#7FDBFF",
    isActive: true,
    socialLinks: {
      instagram: "https://instagram.com/thepaceassessoria",
      youtube: "https://youtube.com/@thepaceassessoria",
    },
    links: [
      {
        label: "Conhecer planos",
        url: "https://example.com/planos",
        description: "Opções de acompanhamento.",
        isActive: true,
        order: 1,
      },
      {
        label: "Falar com a equipe",
        url: "https://wa.me/5500000000000",
        description: "Contato inicial.",
        isActive: true,
        order: 2,
      },
    ],
  },
];

type SanityLinkPageResult = {
  title: string;
  slug: string;
  subtitle?: string;
  description?: string;
  logo?: string;
  backgroundImage?: string;
  themeColor?: string;
  isActive: boolean;
  socialLinks?: {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
  };
  links?: Array<{
    label: string;
    url: string;
    description?: string;
    imageUrl?: string;
    isActive: boolean;
    order: number;
  }>;
};

function normalizePage(page: LinkPage): LinkPage | null {
  if (!page.isActive) {
    return null;
  }

  return {
    ...page,
    links: page.links.filter((link) => link.isActive).sort((a, b) => a.order - b.order),
  };
}

function mapSanityPage(result: SanityLinkPageResult): LinkPage | null {
  const normalized = normalizePage({
    title: result.title,
    slug: result.slug,
    subtitle: result.subtitle,
    description: result.description,
    logo: result.logo,
    backgroundImage: result.backgroundImage,
    themeColor: result.themeColor,
    isActive: result.isActive,
    socialLinks: result.socialLinks,
    links: (result.links || []).map((link) => ({
      label: link.label,
      url: link.url,
      description: link.description,
      imageUrl: link.imageUrl,
      isActive: link.isActive,
      order: link.order ?? 999,
    })),
  });

  return normalized;
}

export async function getLinkPage(slug: string): Promise<LinkPage | null> {
  const mockPage = mockPages.find((item) => item.slug === slug);

  if (!hasSanityEnv) {
    return mockPage ? normalizePage(mockPage) : null;
  }

  try {
    const result = await fetchSanityQuery<SanityLinkPageResult | null>(linkPageBySlugQuery, {
      slug,
    });

    if (!result) {
      return mockPage ? normalizePage(mockPage) : null;
    }

    return mapSanityPage(result);
  } catch {
    return mockPage ? normalizePage(mockPage) : null;
  }
}
