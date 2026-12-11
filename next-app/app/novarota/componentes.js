export function MariaPrea({ mensagem = "Morreu Maria Preá..." }) {
  return <h2 className="maria-prea">{mensagem}</h2>;
}

export function CartaoComponente({ titulo, texto }) {
  return (
    <article className="card">
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </article>
  );
}
