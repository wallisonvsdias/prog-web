import { MariaPrea, CartaoComponente } from "./componentes";

export function AvisoNovaRota({ texto = "Componente exportado em app/novarota/page.js" }) {
  return (
    <div className="info-banner">
      <strong>Aviso de Nova Rota:</strong> {texto}
    </div>
  );
}

export default function NovaRotaHome() {
  return (
    <div className="stack">
      <div className="card">
        <h1>Nova Rota, Nova Página</h1>
        <MariaPrea />
        <MariaPrea mensagem="Maria Preá agora recebe uma mensagem customizada via props!" />
      </div>
      <CartaoComponente
        titulo="Componentes em ./componentes.js"
        texto="A função MariaPrea é um componente reutilizável importado de ./componentes sem associar-se diretamente a uma rota."
      />
    </div>
  );
}
