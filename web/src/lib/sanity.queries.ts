export const linkPageBySlugQuery = /* groq */ `
  *[_type == "linkPage" && slug.current == $slug && isActive == true][0]{
    title,
    "slug": slug.current,
    subtitle,
    description,
    "logo": logo.asset->url,
    "backgroundImage": backgroundImage.asset->url,
    themeColor,
    isActive,
    socialLinks{
      instagram,
      tiktok,
      youtube
    },
    links[]{
      label,
      url,
      description,
      "imageUrl": image.asset->url,
      isActive,
      order
    }
  }
`;
