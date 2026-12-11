import Link from "next/link";

export function Saudacao({ texto = "Bem-vindo ao Next.js App Router!" }) {
  return (
    <div className="info-banner">
      <strong>Saudação:</strong> {texto}
    </div>
  );
}

export function CardInfo({ titulo, descricao }) {
  return (
    <div className="card">
      <h3>{titulo}</h3>
      <p>{descricao}</p>
    </div>
  );
}

const nextRecipes = [
  {
    num: "Receita 13",
    title: "Next.js: aplicação e páginas",
    desc: "Rotas iniciais e exportações nomeadas reutilizadas em /rota1 e /rota2.",
    href: "/rota1",
  },
  {
    num: "Receita 14",
    title: "Next.js: páginas e componentes",
    desc: "Componentes parametrizados (MariaPrea) e subrotas em /novarota.",
    href: "/novarota",
  },
  {
    num: "Receita 15",
    title: "Next.js: layouts e links",
    desc: "RootLayout persistente, layouts aninhados e navegação via next/link.",
    href: "/",
  },
  {
    num: "Receita 16",
    title: "Data fetching I",
    desc: "Busca de filmes na API OMDB no servidor via searchParams e pôsteres.",
    href: "/movies",
  },
  {
    num: "Receita 17",
    title: "Formulário de pesquisa",
    desc: "Componente Form do Next.js com filtros e layout compartilhado em /movies.",
    href: "/movieSearch",
  },
  {
    num: "Receita 18",
    title: "Data fetching e Client Components",
    desc: "Busca no cliente com useState, loading state e formulário memoizado.",
    href: "/clientMovies1",
  },
  {
    num: "Receita 19",
    title: "Implementação de API",
    desc: "Route Handler /api/searchMovies protegendo a API key no servidor.",
    href: "/clientMoviesApi",
  },
  {
    num: "Receita 20",
    title: "Server Actions",
    desc: "Ação searchMovies ('use server') chamada diretamente do cliente.",
    href: "/clientServerMovies",
  },
  {
    num: "Receita 21",
    title: "Rotas dinâmicas e geração estática (SSG)",
    desc: "Detalhes de filmes em /movie/[id] com generateStaticParams, loading.js e Image.",
    href: "/movie/tt0095801",
  },
];

export default function Home() {
  return (
    <div className="stack">
      <section className="hero">
        <h1>Viva Santana!</h1>
        <p>
          Portal das receitas 13 a 21 em Next.js App Router. Clique em qualquer receita abaixo para abrir sua rota.
        </p>
        <div className="link-demo">
          <Link href="/novarota" className="btn">
            Rota 1 (Next Link)
          </Link>
          <a href="/novarota" className="btn btn-outline">
            Rota 1 (jeito antigo com &lt;a&gt;)
          </a>
        </div>
      </section>

      <Saudacao texto="O menu superior está no RootLayout (Receita 15) e não recarrega ao usar <Link>." />

      <section className="recipe-grid">
        {nextRecipes.map((recipe) => (
          <Link key={recipe.num} href={recipe.href} className="recipe-card">
            <div>
              <span className="recipe-badge">{recipe.num}</span>
              <h3>{recipe.title}</h3>
              <p>{recipe.desc}</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
