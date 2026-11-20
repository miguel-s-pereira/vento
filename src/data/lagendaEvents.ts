// Origem: Lagenda - https://lagenda.pt/dados-abertos/eventos.json
// Licença: CC BY 4.0 - https://creativecommons.org/licenses/by/4.0/
// Tratamento: amostras selecionadas manualmente, com apenas alguns campos do original.

import type { LagendaEvent } from "../types/lagendaEvent";

export const lagendaEvents: LagendaEvent[] = [
  {
    id: "novembro-jazz-26-ricardo-toscano-a-love-supreme-d8355",
    nome: "Novembro Jazz '26 . Ricardo Toscano, A Love Supreme",
    sala_id: "casa-da-criatividade-sao-joao-da-madeira",
    lat: 40.8988258,
    lon: -8.4897897,
    tipo: "Música",
    sala: "Casa da Criatividade - São João da Madeira",
    concelho: "São João da Madeira",
    pagina:
      "https://lagenda.pt/e/novembro-jazz-26-ricardo-toscano-a-love-supreme-d8355.html",
    ligacao_oficial: "https://www.casadacriatividade.com",
  },
  {
    id: "a-alquimia-da-forma-b641f",
    nome: "A Alquimia da Forma",
    sala_id: "museu-da-chapelaria",
    lat: null,
    lon: null,
    tipo: "Exposições",
    sala: "Museu da Chapelaria",
    concelho: "São João da Madeira",
    pagina: "https://lagenda.pt/e/a-alquimia-da-forma-b641f.html",
    ligacao_oficial:
      "https://www.museudachapelaria.pt/pt/agenda/exposicoes-temporarias/a-alquimia-da-forma",
  },
];
