# Programação Web — Receitas 1 a 21

Site único em **Next.js (App Router)** reunindo todas as **21 receitas** da trilha de **Programação Web** (BSI · 4º Semestre), com página Home simples direcionando diretamente para cada receita numerada.

## Estrutura do Projeto

- `app/` — Página Home (`/`) e receitas 13 a 21 no Next.js App Router
- `public/recipes/` — Receitas estáticas 1 a 12 (HTML, CSS, JS e React via CDN)
- `next.config.mjs` & `package.json` — Configuração na raiz única do repositório

## Como Executar

```bash
npm install
npm run dev
```

Acesse **http://localhost:3000** — a página inicial lista da **Receita 1** até a **Receita 21** e cada clique abre a receita correspondente no mesmo servidor.

Para build e servidor de produção:

```bash
npm run build
npm run start
```

## Mapeamento das Receitas na Home (`/`)

- **Receitas 1–12** (HTML, CSS, JS e React via CDN): servidas estaticamente em `/recipes/recipe01/...` até `/recipes/recipe12/index.html`.
- **Receita 13**: `/rota1` (e `/rota2`) — aplicação, páginas e exportações nomeadas.
- **Receita 14**: `/novarota` (e `/novarota/subrota`) — componentes parametrizados.
- **Receita 15**: `/receita15` — `RootLayout`, layouts aninhados e `next/link`.
- **Receita 16**: `/movies` — Data fetching no servidor (OMDB API via `searchParams`).
- **Receita 17**: `/movieSearch` — Formulário de pesquisa com `next/form` e layout persistente em `/movies`.
- **Receita 18**: `/clientMovies1` — Client Component com `useState`, loading state e `React.memo`.
- **Receita 19**: `/clientMoviesApi` + `/api/searchMovies` — Route Handler protegendo a API key.
- **Receita 20**: `/clientServerMovies` — Server Action `searchMovies` (`'use server'`).
- **Receita 21**: `/movie/[id]` (ex.: `/movie/tt0095801`) — Rotas dinâmicas, SSG (`generateStaticParams`), `loading.js` e `next/image`.

> **Nota:** As rotas de filmes utilizam a API da OMDB. Você pode definir `OMDB_API_KEY` (servidor) e `NEXT_PUBLIC_OMDB_API_KEY` (cliente) em `.env.local` se desejar usar uma chave própria.
