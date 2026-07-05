# The Pace Running

Base do projeto `The Pace Running`, separada em dois apps:

- `web`: site público em Next.js
- `studio`: painel editorial em Sanity Studio

## Estrutura

```text
the_pece/
├── web/
└── studio/
```

## Requisitos

- Node.js 20+
- npm 10+

## Instalação

Na raiz do projeto:

```bash
cd /home/jefferson/code/the_pece
npm install
```

Ou, se preferir instalar por projeto:

```bash
cd /home/jefferson/code/the_pece/web && npm install
cd /home/jefferson/code/the_pece/studio && npm install
```

## Ambiente

Copie o exemplo de ambiente do `web`:

```bash
cd /home/jefferson/code/the_pece/web
cp .env.example .env.local
```

Se as variaveis do Sanity nao estiverem configuradas, o `web` usa dados mockados para a rota dinamica.

## Rodando localmente

### Web

```bash
cd /home/jefferson/code/the_pece/web
npm run dev
```

Disponivel em `http://localhost:3000`.

### Studio

```bash
cd /home/jefferson/code/the_pece/studio
npm run dev
```

Disponivel em `http://localhost:3333`.

## Rotas iniciais

- `/`: landing "Em breve"
- `/[slug]`: pagina dinamica estilo Linktree carregada via service `getLinkPage(slug)`

Exemplos de slugs:

- `/links`
- `/club`
- `/acessoria`

## Deploy

O `web` esta preparado para deploy na Vercel com App Router e leitura por variaveis `NEXT_PUBLIC_SANITY_*`.

Para publicar o Studio, configure as variaveis reais do Sanity e execute o build correspondente.
