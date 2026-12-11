"use client";

import Form from "next/form";
import Link from "next/link";
import { useState } from "react";
import { searchMovies } from "../actions/movieActions";

export default function Home() {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleAction(formData) {
    setIsLoading(true);
    try {
      const res = await searchMovies(formData);
      setData(res || {});
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="stack">
      <div className="card">
        <h1>Server Actions — Receita 20</h1>
        <p>
          O formulário abaixo invoca diretamente a Server Action <code>searchMovies</code> executada no servidor,
          sem expor rotas de API ou chaves no navegador.
        </p>
      </div>

      <MovieForm actionHandler={handleAction} isLoading={isLoading} />

      {data?.error && <div className="error-banner">{data.error}</div>}
      {data?.Response === "False" && (
        <div className="info-banner">{data.Error || "Nenhum resultado encontrado."}</div>
      )}
      {data?.Search && data.Search.length > 0 && <MovieTable movies={data.Search} />}
    </div>
  );
}

export function MovieForm({ actionHandler, isLoading }) {
  return (
    <Form action={actionHandler} className="card search-form">
      <div className="field">
        <label htmlFor="idTitleSearchKey">Título</label>
        <input
          id="idTitleSearchKey"
          name="titleSearchKey"
          placeholder="Ex.: bagdad, inception"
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
          placeholder="Opcional"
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
      <button type="submit" className="btn" disabled={isLoading}>
        {isLoading ? "Buscando..." : "Pesquisar"}
      </button>
    </Form>
  );
}

export function MovieTable({ movies }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Ano</th>
            <th>Tipo</th>
            <th>IMDb ID</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((m) => (
            <tr key={m.imdbID}>
              <td>
                <Link href={`/movie/${m.imdbID}`}>{m.Title}</Link>
              </td>
              <td>{m.Year}</td>
              <td>{m.Type}</td>
              <td>
                <Link href={`/movie/${m.imdbID}`}>{m.imdbID}</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
