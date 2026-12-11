"use server";

const OMDB_API_KEY = process.env.OMDB_API_KEY || "f1cbc41e";

export async function searchMovies(formData) {
  const titleSearchKey = String(formData.get("titleSearchKey") || "").trim();
  const year = String(formData.get("year") || "").trim();
  const type = String(formData.get("type") || "").trim();

  if (!titleSearchKey) {
    return { Search: [] };
  }

  const params = new URLSearchParams({
    apikey: OMDB_API_KEY,
    s: titleSearchKey,
  });

  if (year) {
    params.set("y", year);
  }
  if (type) {
    params.set("type", type);
  }

  try {
    const httpRes = await fetch(`https://www.omdbapi.com/?${params.toString()}`, {
      cache: "no-store",
    });
    const jsonRes = await httpRes.json();
    return jsonRes;
  } catch (err) {
    return { error: `Erro na requisição: ${err.message}` };
  }
}
