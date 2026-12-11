import Form from "next/form";

export function MovieSearchForm() {
  return (
    <div className="card" style={{ marginBottom: "20px" }}>
      <h2>Pesquisar Filmes (Next.js Form)</h2>
      <p style={{ marginBottom: "14px" }}>
        Este formulário envia os parâmetros via URL para <code>/movies</code> sem recarregar o layout pai.
      </p>
      <Form action="/movies" className="search-form">
        <div className="field">
          <label htmlFor="idTitleSearchKey">Título</label>
          <input
            id="idTitleSearchKey"
            name="titleSearchKey"
            placeholder="Ex.: bagdad, matrix, batman"
            defaultValue=""
          />
        </div>
        <div className="field" style={{ maxWidth: "140px" }}>
          <label htmlFor="idYear">Ano</label>
          <input
            id="idYear"
            name="year"
            type="number"
            min="1900"
            max="2030"
            placeholder="Ex.: 1987"
          />
        </div>
        <div className="field" style={{ maxWidth: "180px" }}>
          <label htmlFor="idType">Tipo</label>
          <select id="idType" name="type" defaultValue="">
            <option value="">Todos</option>
            <option value="movie">Filme</option>
            <option value="series">Série</option>
            <option value="episode">Episódio</option>
          </select>
        </div>
        <button type="submit" className="btn">
          Pesquisar
        </button>
      </Form>
    </div>
  );
}

export default async function MovieSearchPage() {
  return (
    <div className="stack">
      <div className="card">
        <h1>Formulário de Pesquisa — Receita 17</h1>
        <p>Preencha os filtros abaixo para consultar os resultados no Server Component.</p>
      </div>
      <MovieSearchForm />
    </div>
  );
}
