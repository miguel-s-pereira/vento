import type { Experience } from "../types/experience";

import concertDemoImage from "../assets/images/concert-demo.jpg";

export const experiences: Experience[] = [
  {
    id: "concerto-demo",
    title: "Concerto de demonstração",
    category: "Música",
    location: "São João da Madeira · Local por definir",
    kind: "event",
    description:
      "Concerto fictício criado para demonstrar a apresentação de acontecimentos no Vento.",
    startsAt: "2026-10-24T21:30:00+01:00",
    coordinates: {
      latitude: 40.902,
      longitude: -8.49,
    },
    image: {
      src: concertDemoImage,
      alt: "Fotografia ilustrativa de uma atuação de jazz com voz, saxofone e baixo.",
    },
  },
  {
    id: "oficina-demo",
    title: "Oficina criativa de demonstração",
    category: "Arte",
    location: "São João da Madeira · Local por definir",
    kind: "event",
    description:
      "Oficina fictícia de expressão artística, usada para testar a descoberta de atividades.",
    startsAt: "2026-10-25T15:00:00+00:00",
    coordinates: {
      latitude: 40.91,
      longitude: -8.49,
    },
  },
  {
    id: "espaco-cultural-demo",
    title: "Espaço cultural de demonstração",
    category: "Cultura",
    location: "São João da Madeira · Local por definir",
    kind: "place",
    description:
      "Espaço cultural fictício, usado para demonstrar a apresentação de locais permanentes.",
    coordinates: {
      latitude: 40.93,
      longitude: -8.49,
    },
  },
];
