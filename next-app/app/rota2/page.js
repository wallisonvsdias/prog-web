import { CardInfo } from "../page";

export default function Rota2Page() {
  return (
    <div className="stack">
      <div className="card">
        <h1>Rota 2 — Receita 13</h1>
        <p>Segunda rota independente criada no App Router para os exercícios da Receita 13.</p>
      </div>
      <CardInfo
        titulo="Roteamento por Diretórios"
        descricao="Cada subdiretório de app/ contendo um arquivo page.js com export default define uma nova URL pública."
      />
    </div>
  );
}
