"use client";

import Link from "next/link";
import { useState } from "react";

export default function ClientMoviesApiPage() {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const query = title.trim();
    if (!query) {
      setMovies([]);
      setErrorMessage("Informe um título para consultar a API interna.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams({ titleSearchKey: query });
      if (year.trim()) {
        params.set("year", year.trim());
      }
      const res = await fetch(`/api/searchMovies?${params.toString()}`);
      const jsonRes = await res.json();

      if (!res.ok || jsonRes.Response === "False") {
        setMovies([]);
        setErrorMessage(jsonRes.Error || "Nenhum resultado encontrado.");
      } else {
        setMovies(jsonRes.Search || []);
      }
    } catch (err) {
      setMovies([]);
      setErrorMessage(`Falha na requisição: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="stack">
      <div className="card">
        <h1>Client Component consumindo API Própria — Receita 19</h1>
        <p>
          O navegador consulta <code>/api/searchMovies</code> no servidor Next.js, mantendo a chave da OMDB protegida no back-end.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card search-form">
        <div className="field">
          <label htmlFor="apiTitle">Título</label>
          <input
            id="apiTitle"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex.: happy, matrix"
          />
        </div>
        <div className="field" style={{ maxWidth: "140px" }}>
          <label htmlFor="apiYear">Ano</label>
          <input
            id="apiYear"
            type="number"
            min="1900"
            max="2030"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Opcional"
          />
        </div>
        <button type="submit" className="btn" disabled={isLoading}>
          {isLoading ? "Consultando API..." : "Pesquisar"}
        </button>
      </form>

      {errorMessage && <div className="error-banner">{errorMessage}</div>}

      {movies.length > 0 && (
        <div className="movie-grid">
          {movies.map((m) => (
            <Link key={m.imdbID} href={`/movie/${m.imdbID}`} className="movie-card">
              {m.Poster && m.Poster !== "N/A" ? (
                <img
                  src={m.Poster}
                  alt={`Poster de ${m.Title}`}
                  className="movie-poster"
                />
              ) : (
                <div className="movie-poster-placeholder">Sem pôster</div>
              )}
              <div className="movie-info">
                <h3>{m.Title}</h3>
                <p className="movie-meta">
                  {m.Year} · {m.Type}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
