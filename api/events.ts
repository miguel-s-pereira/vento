import { toExperiences } from "../src/utils/lagenda.js";

import { venues } from "../src/data/venues.js";

export async function GET() {
  const url = "https://lagenda.pt/dados-abertos/eventos.json";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Recurso não encontrado (Erro 404)");
      }
      if (response.status === 500) {
        throw new Error("Erro interno no servidor (Erro 500)");
      }
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const result = await response.json();

    if (!Array.isArray(result.eventos)) {
      throw new Error("Formato inesperado dos dados da Lagenda");
    }

    const sjmFilter = result.eventos.filter(
      (event: { concelho: string }) => event.concelho === "São João da Madeira",
    );

    const convertedSjmFilter = toExperiences(sjmFilter, venues);

    const eventsWithoutCoordinates = convertedSjmFilter.filter(
      (event) => !event.coordinates,
    ).length;

    return Response.json({
      totalEvents: sjmFilter.length,
      eventsWithoutCoordinates,
      convertedSjmFilter,
    });
  } catch (error) {
    console.error(error);
    return Response.json("Não foi possível obter os eventos.", { status: 502 });
  }
}
