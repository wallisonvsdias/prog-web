"use client";

import Link from "next/link";
import React, { useCallback, useState } from "react";

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY || "f1cbc41e";

export default function Home() {
  const [resultMovies, setResultMovies] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAction = useCallback(async (titleSearchKey) => {
    const query = titleSearchKey.trim();
    if (!query) {
      setResultMovies([]);
      setErrorMessage("Digite um título para pesquisar.");
      return;
    }

    setErrorMessage("");
    const httpRes = await fetch(
      `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`
    );
    const jsonRes = await httpRes.json();

    if (jsonRes.Response === "False") {
      setResultMovies([]);
      setErrorMessage(jsonRes.Error || "Nenhum filme encontrado.");
      return;
    }

    setResultMovies(jsonRes.Search || []);
  }, []);

  return (
    <div className="stack">
      <div className="card">
        <h1>Client Component + useState — Receita 18</h1>
        <p>
          Busca executada no navegador com estado preservado no formulário, botão bloqueado durante a requisição,
          submissão com Enter e <code>MovieForm</code> memoizado com <code>React.memo</code> para não re-renderizar quando a tabela atualiza.
        </p>
      </div>

      <MovieForm handleAction={handleAction} />

      {errorMessage && <div className="error-banner">{errorMessage}</div>}

      <MovieTable movies={resultMovies} />
    </div>
  );
}

export const MovieForm = React.memo(function MovieForm({ handleAction }) {
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  console.log("Renderizando MovieForm");

  async function onSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    try {
      await handleAction(title);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card search-form">
      <div className="field">
        <label htmlFor="idTitleSearchKey">Título</label>
        <input
          id="idTitleSearchKey"
          name="titleSearchKey"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Digite o título e pressione Enter..."
        />
      </div>
      <button type="submit" className="btn" disabled={isLoading}>
        {isLoading ? "Pesquisando..." : "Pesquisar"}
      </button>
    </form>
  );
});

export function MovieTable({ movies }) {
  console.log("Renderizando MovieTable");

  if (!movies || movies.length === 0) {
    return (
      <div className="info-banner">
        Nenhum resultado carregado ainda. Faça uma pesquisa acima.
      </div>
    );
  }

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
