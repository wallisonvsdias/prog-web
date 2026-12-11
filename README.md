# Programação Web — Receitas 1 a 21

Repositório com a resolução completa das receitas 1 a 21 da trilha de **Programação Web** (BSI · 4º Semestre), incluindo uma página inicial (`index.html`) para navegar diretamente para cada receita.

## Estrutura do Projeto

- **`index.html` & `style.css`**: Página Home com filtros por trilha, busca por texto e acesso direto a todas as 21 receitas.
- **HTML, CSS & JavaScript (Receitas 1–8)**:
  - `recipe01/` — HTML básico
  - `recipe02/` — CSS básico
  - `recipe03/` — JavaScript básico (`exercise01.html`, `exercise02.html`, `exercise.03.html`)
  - `recipe04/` — JavaScript básico 2 (`map`)
  - `recipe05/` — Arrow functions e callbacks (`exercise01.html`, `exercise02.html`, `exercise03.html`)
  - `recipe06/` — Objetos JSON
  - `recipe07/` — Fetch e tabela modular
  - `recipe08/` — Promessas (`then` / `catch`)
- **React no Navegador (Receitas 9–12)**:
  - `recipe09/index.html` — Primeiros passos com `React.createElement` e tabela fixa
  - `recipe10/index.html` — Introdução ao JSX com Babel e renderização interativa
  - `recipe11/index.html` — Componentes com classes (`React.Component`) e `this.props`
  - `recipe12/index.html` — Desestruturação de props e tabela dinâmica
- **Next.js App Router (Receitas 13–21)** em `next-app/`:
  - Receita 13: `/`, `/rota1`, `/rota2` (páginas e exports nomeados)
  - Receita 14: `/novarota`, `/novarota/subrota` (componentes parametrizados)
  - Receita 15: `app/layout.js` e `app/novarota/layout.js` (RootLayout, sublayouts e `next/link`)
  - Receita 16: `/movies` (Server Component + fetch OMDB via `searchParams`)
  - Receita 17: `/movieSearch` e layout compartilhado em `/movies` (`next/form`)
  - Receita 18: `/clientMovies1` (Client Component, `useState`, `React.memo` e `useCallback`)
  - Receita 19: `/api/searchMovies` e `/clientMoviesApi` (Route Handler protegendo a chave OMDB)
  - Receita 20: `/clientServerMovies` + `app/actions/movieActions.js` (Server Actions `'use server'`)
  - Receita 21: `/movie/[id]` + `loading.js` (Rotas dinâmicas, SSG com `generateStaticParams`, ISR e `next/image`)

## Como Executar

### 1. Página Home e Receitas Estáticas (1–12)
Abra `index.html` diretamente no navegador ou sirva a raiz com um servidor HTTP local (recomendado para os módulos ES6 das receitas 7 e 8):

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

### 2. Aplicação Next.js (Receitas 13–21)
```bash
cd next-app
npm install
npm run dev
```

Acesse `http://localhost:3000`. Para build e servidor de produção:

```bash
npm run build
npm run start
```

> **Nota:** As rotas de filmes utilizam a API pública da OMDB. Você pode definir `OMDB_API_KEY` (servidor) e `NEXT_PUBLIC_OMDB_API_KEY` (cliente) em `.env.local` se desejar usar uma chave própria.
