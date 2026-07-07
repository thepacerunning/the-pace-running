import { defineArrayMember, defineField, defineType } from "sanity";

export const linkPageType = defineType({
  name: "linkPage",
  title: "Páginas de Links",
  type: "document",
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
    },
    prepare({ title, slug }) {
      return {
        title: title || "Página sem título",
        subtitle: slug ? `/${slug}` : "Endereço não configurado",
      };
    },
  },
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      description: "Nome principal exibido no topo da página pública.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Endereço da página",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      description: "Define a URL pública da página. Exemplo: /links ou /club.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtítulo",
      type: "string",
      description: "Texto curto de apoio acima do título principal.",
    }),
    defineField({
      name: "description",
      title: "Descrição",
      type: "text",
      rows: 4,
      description: "Resumo editorial ou explicação breve sobre a página.",
    }),
    defineField({
      name: "socialLinks",
      title: "Redes sociais",
      type: "object",
      description: "Ícones exibidos logo abaixo da descrição da página.",
      fields: [
        defineField({
          name: "instagram",
          title: "Instagram",
          type: "url",
          description: "URL completa do perfil no Instagram.",
        }),
        defineField({
          name: "tiktok",
          title: "TikTok",
          type: "url",
          description: "URL completa do perfil no TikTok.",
        }),
        defineField({
          name: "youtube",
          title: "YouTube",
          type: "url",
          description: "URL completa do canal no YouTube.",
        }),
      ],
    }),
    defineField({
      name: "logo",
      title: "Logo ou imagem de perfil",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Imagem principal exibida no avatar da página.",
    }),
    defineField({
      name: "backgroundImage",
      title: "Imagem de fundo",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Imagem opcional para ambientar o fundo da página pública.",
    }),
    defineField({
      name: "themeColor",
      title: "Cor principal",
      type: "string",
      description: "Cor em hexadecimal para detalhes visuais. Exemplo: #E96F2F.",
    }),
    defineField({
      name: "isActive",
      title: "Página ativa?",
      type: "boolean",
      initialValue: true,
      description: "Quando desativada, a pagina publica retorna 404.",
    }),
    defineField({
      name: "links",
      title: "Botões / Links",
      type: "array",
      description: "Lista de botões exibidos na página. Apenas links ativos aparecem no site.",
      of: [
        defineArrayMember({
          name: "linkItem",
          title: "Botão",
          type: "object",
          preview: {
            select: {
              title: "label",
              subtitle: "url",
              media: "image",
            },
          },
          fields: [
            defineField({
              name: "label",
              title: "Texto do botão",
              type: "string",
              description: "Título principal do botão mostrado para o visitante.",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL de destino",
              type: "url",
              description: "Endereço que será aberto ao tocar no botão.",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Descrição",
              type: "string",
              description: "Texto opcional exibido abaixo do título do botão.",
            }),
            defineField({
              name: "image",
              title: "Imagem do link",
              type: "image",
              options: {
                hotspot: true,
              },
              description: "Imagem pequena exibida à esquerda do botão. Exemplo: logo, foto ou ícone visual.",
            }),
            defineField({
              name: "isActive",
              title: "Link ativo?",
              type: "boolean",
              initialValue: true,
              description: "Somente links ativos são exibidos na página pública.",
            }),
            defineField({
              name: "order",
              title: "Ordem",
              type: "number",
              initialValue: 1,
              description: "Define a ordem de exibição, do menor para o maior.",
              validation: (Rule) => Rule.required().integer().min(1),
            }),
          ],
        }),
      ],
    }),
  ],
});
