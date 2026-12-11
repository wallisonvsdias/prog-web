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

export default function Home() {
  return (
    <div className="stack">
      <div className="hero">
        <h1>Viva Santana!</h1>
        <p>
          Aplicação Next.js (App Router) construída progressivamente nas receitas 13 a 21 da trilha de Programação Web.
        </p>
      </div>
      <Saudacao texto="Componente nomeado exportado em app/page.js (Receita 13)." />
    </div>
  );
}
