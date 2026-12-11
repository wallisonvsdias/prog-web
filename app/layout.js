import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Programação Web — Receitas 1 a 21",
  description: "Site único com todas as receitas 1 a 21 da trilha de Programação Web",
};

export default function RootLayout({ children }) {
  console.log("montando layout");

  return (
    <html lang="pt-BR">
      <body>
        <header className="navbar">
          <div className="navbar-inner">
            <Link href="/" className="brand">
              Programação Web <span>· Receitas 1–21</span>
            </Link>
            <nav className="nav-links" aria-label="Voltar para Home">
              <Link href="/">← Home</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
