import Link from "next/link";

export default function Receita15Page() {
  return (
    <div className="stack">
      <div className="hero">
        <h1>Viva Santana!</h1>
        <p>
          Receita 15 — Layouts e Links no Next.js App Router. O <code>RootLayout</code> envolve todas as páginas sem ser
          remontado ao navegar com <code>&lt;Link&gt;</code> (observe o log <code>"montando layout"</code> no servidor).
        </p>
        <div className="link-demo">
          <Link href="/novarota" className="btn">
            Rota 1 (Next Link)
          </Link>
          <a href="/novarota" className="btn btn-outline">
            Rota 1 (jeito antigo com &lt;a&gt;)
          </a>
        </div>
      </div>

      <div className="card">
        <h3>Comportamento do RootLayout</h3>
        <p>
          Ao clicar em <strong>Rota 1 (Next Link)</strong>, o Next.js realiza navegação no cliente preservando o{" "}
          <code>RootLayout</code>. Ao usar a marca tradicional <code>&lt;a&gt;</code>, o navegador recarrega o documento
          inteiro.
        </p>
      </div>
    </div>
  );
}
