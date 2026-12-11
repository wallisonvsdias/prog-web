import Link from "next/link";

const OMDB_API_KEY = process.env.OMDB_API_KEY || "f1cbc41e";

export default async function MoviesPage({ searchParams }) {
  const { titleSearchKey = "bagdad", year = "", type = "" } = await searchParams;
  const queryTitle = titleSearchKey.trim() || "bagdad";

  const params = new URLSearchParams({
    apikey: OMDB_API_KEY,
    s: queryTitle,
  });

  if (year.trim()) {
    params.set("y", year.trim());
  }
  if (type.trim()) {
    params.set("type", type.trim());
  }

  let data = null;
  let fetchError = null;

  try {
    const res = await fetch(`https://www.omdbapi.com/?${params.toString()}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    data = await res.json();
  } catch (err) {
    fetchError = err.message;
  }

  const movies = Array.isArray(data?.Search) ? data.Search : [];

  return (
    <div className="stack">
      <div className="card">
        <h1>Busca de Filmes (Server Component) — Receita 16</h1>
        <p>
          Consulta realizada no servidor para <strong>{queryTitle}</strong>
          {year ? ` · Ano: ${year}` : ""}
          {type ? ` · Tipo: ${type}` : ""}.
        </p>
      </div>

      {fetchError && (
        <div className="error-banner">
          Erro ao consultar a API OMDB: {fetchError}
        </div>
      )}

      {!fetchError && data?.Response === "False" && (
        <div className="info-banner">
          Nenhum resultado encontrado: {data.Error || "tente outra palavra-chave."}
        </div>
      )}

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
