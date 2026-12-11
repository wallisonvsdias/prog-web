const OMDB_API_KEY = process.env.OMDB_API_KEY || "f1cbc41e";

export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;
  const titleSearchKey = (searchParams.get("titleSearchKey") || "").trim();
  const year = (searchParams.get("year") || "").trim();
  const type = (searchParams.get("type") || "").trim();

  if (!titleSearchKey) {
    return Response.json(
      { Search: [], Response: "False", Error: "Parâmetro titleSearchKey é obrigatório." },
      { status: 400 }
    );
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
    return Response.json({ ...jsonRes });
  } catch (err) {
    return Response.json(
      { Search: [], Response: "False", Error: `Erro ao consultar OMDB: ${err.message}` },
      { status: 500 }
    );
  }
}
