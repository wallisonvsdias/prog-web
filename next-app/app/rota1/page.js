import { Saudacao, CardInfo } from "../page";

export default function Rota1Page() {
  return (
    <div className="stack">
      <div className="card">
        <h1>Rota 1 — Receita 13</h1>
        <p>
          Esta rota demonstra a criação de novos diretórios dentro de <code>app/</code> e a reutilização de componentes
          exportados sem <code>default</code> a partir de <code>app/page.js</code>.
        </p>
      </div>
      <Saudacao texto="Renderizado dentro de /rota1 importando Saudacao de ../page!" />
      <CardInfo
        titulo="Exportações Nomeadas"
        descricao="Funções exportadas com export function podem ser importadas como marcas JSX em qualquer outra rota."
      />
    </div>
  );
}
