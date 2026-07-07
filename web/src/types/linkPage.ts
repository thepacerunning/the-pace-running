export type LinkItem = {
  label: string;
  url: string;
  description?: string;
  imageUrl?: string;
  isActive: boolean;
  order: number;
};

export type LinkPageSocialLinks = {
  instagram?: string;
  tiktok?: string;
  youtube?: string;
};

export type LinkPage = {
  title: string;
  slug: string;
  subtitle?: string;
  description?: string;
  logo?: string;
  backgroundImage?: string;
  themeColor?: string;
  isActive: boolean;
  socialLinks?: LinkPageSocialLinks;
  links: LinkItem[];
};
