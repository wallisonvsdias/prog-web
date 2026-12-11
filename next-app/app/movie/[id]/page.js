import Image from "next/image";
import Link from "next/link";

const OMDB_API_KEY = process.env.OMDB_API_KEY || "f1cbc41e";

export const revalidate = 60 * 60 * 24;

export async function generateStaticParams() {
  try {
    const allMovies = await fetch(
      `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=lady`
    ).then((res) => res.json());

    if (!Array.isArray(allMovies?.Search)) {
      return [];
    }

    return allMovies.Search.map((movie) => ({
      id: movie.imdbID,
    }));
  } catch {
    return [];
  }
}

export default async function MovieDetailPage({ params }) {
  const { id } = await params;

  let movie = null;
  let errorMsg = null;

  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${encodeURIComponent(id)}&plot=full`
    );
    movie = await res.json();
    if (movie?.Response === "False") {
      errorMsg = movie.Error || "Filme não encontrado.";
    }
  } catch (err) {
    errorMsg = err.message;
  }

  return (
    <div className="stack">
      <div>
        <Link href="/movies" className="btn btn-outline">
          ← Voltar para busca de filmes
        </Link>
      </div>

      {errorMsg || !movie ? (
        <div className="error-banner">
          Não foi possível carregar o filme ({id}): {errorMsg || "erro desconhecido"}.
        </div>
      ) : (
        <article className="card movie-detail">
          <div>
            {movie.Poster && movie.Poster !== "N/A" ? (
              <Image
                src={movie.Poster}
                alt={`Poster de ${movie.Title}`}
                width={280}
                height={420}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "10px",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div className="movie-poster-placeholder" style={{ borderRadius: "10px" }}>
                Sem pôster disponível
              </div>
            )}
          </div>

          <div className="stack" style={{ gap: "12px" }}>
            <div>
              <span className="recipe-badge">Receita 21 · Rota Dinâmica &amp; SSG</span>
              <h1>
                {movie.Title} ({movie.Year})
              </h1>
            </div>

            <p>
              <strong>Gênero:</strong> {movie.Genre || "N/D"}
            </p>
            <p>
              <strong>Direção:</strong> {movie.Director || "N/D"}
            </p>
            <p>
              <strong>Elenco:</strong> {movie.Actors || "N/D"}
            </p>
            <p>
              <strong>Duração:</strong> {movie.Runtime || "N/D"} · <strong>Nota IMDb:</strong>{" "}
              {movie.imdbRating || "N/D"}
            </p>
            <p>
              <strong>Sinopse:</strong> {movie.Plot || "Sinopse indisponível."}
            </p>
          </div>
        </article>
      )}
    </div>
  );
}
