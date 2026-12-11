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

const recipes = [
  { num: 1, title: "HTML básico", href: "/recipes/recipe01/main.html", external: true },
  { num: 2, title: "CSS básico", href: "/recipes/recipe02/main.html", external: true },
  {
    num: 3,
    title: "JavaScript básico",
    href: "/recipes/recipe03/exercise01.html",
    external: true,
    extras: [
      { label: "Ex. 2", href: "/recipes/recipe03/exercise02.html" },
      { label: "Ex. 3", href: "/recipes/recipe03/exercise.03.html" },
    ],
  },
  { num: 4, title: "JavaScript básico 2", href: "/recipes/recipe04/main.html", external: true },
  {
    num: 5,
    title: "Arrow functions e callbacks",
    href: "/recipes/recipe05/exercise01.html",
    external: true,
    extras: [
      { label: "Ex. 2", href: "/recipes/recipe05/exercise02.html" },
      { label: "Ex. 3", href: "/recipes/recipe05/exercise03.html" },
    ],
  },
  { num: 6, title: "Objetos JSON", href: "/recipes/recipe06/index.html", external: true },
  { num: 7, title: "Fetch", href: "/recipes/recipe07/index.html", external: true },
  { num: 8, title: "Promessas", href: "/recipes/recipe08/index.html", external: true },
  { num: 9, title: "React: primeiros passos", href: "/recipes/recipe09/index.html", external: true },
  { num: 10, title: "React: introdução ao JSX", href: "/recipes/recipe10/index.html", external: true },
  { num: 11, title: "React: componentes com classes", href: "/recipes/recipe11/index.html", external: true },
  { num: 12, title: "React: propriedades e desestruturação", href: "/recipes/recipe12/index.html", external: true },
  { num: 13, title: "Next.js: aplicação e páginas", href: "/rota1" },
  { num: 14, title: "Next.js: páginas e componentes", href: "/novarota" },
  { num: 15, title: "Next.js: layouts e links", href: "/receita15" },
  { num: 16, title: "Data fetching I", href: "/movies" },
  { num: 17, title: "Formulário de pesquisa", href: "/movieSearch" },
  { num: 18, title: "Data fetching e Client Components", href: "/clientMovies1" },
  { num: 19, title: "Implementação de API", href: "/clientMoviesApi" },
  { num: 20, title: "Server Actions", href: "/clientServerMovies" },
  { num: 21, title: "Rotas dinâmicas e geração estática (SSG)", href: "/movie/tt0095801" },
];

export default function Home() {
  return (
    <div className="stack">
      <div className="simple-header">
        <h1>Programação Web — Receitas 1 a 21</h1>
        <p>Clique em qualquer receita abaixo para abrir diretamente no mesmo site.</p>
      </div>

      <section className="simple-grid" aria-label="Lista de receitas">
        {recipes.map((recipe) => (
          <article key={recipe.num} className="simple-card">
            <div>
              <span className="recipe-badge">Receita {recipe.num}</span>
              <h2>
                {recipe.external ? (
                  <a href={recipe.href} className="simple-card-link">
                    {recipe.title}
                  </a>
                ) : (
                  <Link href={recipe.href} className="simple-card-link">
                    {recipe.title}
                  </Link>
                )}
              </h2>
            </div>

            {recipe.extras && (
              <div className="simple-extras">
                {recipe.extras.map((extra) => (
                  <a key={extra.href} href={extra.href}>
                    {extra.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
