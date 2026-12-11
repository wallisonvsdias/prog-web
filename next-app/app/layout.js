import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Programação Web — Next.js",
  description: "Receitas 13 a 21 da trilha de Programação Web",
};

const navItems = [
  { href: "/", label: "Início" },
  { href: "/rota1", label: "Rota 1" },
  { href: "/novarota", label: "Nova Rota" },
  { href: "/movies", label: "Movies (SSR)" },
  { href: "/movieSearch", label: "MovieSearch" },
  { href: "/clientMovies1", label: "Client Movies" },
  { href: "/clientMoviesApi", label: "Client + API" },
  { href: "/clientServerMovies", label: "Server Actions" },
  { href: "/movie/tt0095801", label: "Filme SSG" },
];

export default function RootLayout({ children }) {
  console.log("montando layout");

  return (
    <html lang="pt-BR">
      <body>
        <header className="navbar">
          <div className="navbar-inner">
            <Link href="/" className="brand">
              Programação Web <span>· Next.js</span>
            </Link>
            <nav className="nav-links" aria-label="Navegação principal">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
