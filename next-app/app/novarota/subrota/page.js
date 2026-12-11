import { AvisoNovaRota } from "../page";
import { MariaPrea } from "../componentes";

export default function SubRotaPage() {
  return (
    <div className="stack">
      <div className="card">
        <h1>Subrota dentro de /novarota</h1>
        <p>Página em <code>app/novarota/subrota/page.js</code> reutilizando componentes da rota pai.</p>
        <MariaPrea mensagem="Maria Preá reutilizada na subrota!" />
      </div>
      <AvisoNovaRota texto="Importado diretamente de app/novarota/page.js (exercício 2 da Receita 14)." />
    </div>
  );
}
