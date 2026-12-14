import type { Experience } from "../types/experience";
import type { LagendaEvent } from "../types/lagendaEvent";
import type { Coordinates } from "../types/location";
import type { Venue } from "../types/venue";
import { formatDateForInput, getUpcomingDates } from "./date.js";

export function resolveEventCoordinates(
  event: LagendaEvent,
  collection: Venue[],
): Coordinates | undefined {
  const foundVenue = collection.find((venue) => venue.id === event.sala_id);

  if (event.lat !== null && event.lon !== null) {
    return {
      latitude: event.lat,
      longitude: event.lon,
    };
  } else if (foundVenue) {
    return foundVenue.coordinates;
  } else {
    return undefined;
  }
}

export function resolveEventCategory(tipo: string): string {
  switch (tipo) {
    case "Música":
      return "Música";
    case "Exposições":
      return "Arte";
    default:
      return "Outros";
  }
}

export function formatEventLocation(sala: string, concelho: string): string {
  const suffix = ` - ${concelho}`;
  const hasSuffix = sala.endsWith(suffix);
  let venueName = sala;

  if (hasSuffix) {
    venueName = venueName.slice(0, sala.length - suffix.length);
  }

  return `${venueName} · ${concelho}`;
}

export function toExperience(
  event: LagendaEvent,
  collection: Venue[],
  today: string,
): Experience {
  const coordinates = resolveEventCoordinates(event, collection);

  return {
    id: event.id,
    title: event.nome,
    category: resolveEventCategory(event.tipo),
    location: formatEventLocation(event.sala, event.concelho),
    kind: "event",
    coordinates: coordinates,
    dates: getUpcomingDates(event.datas, today),
    timeLabel: event.hora,
    sourceUrl: event.pagina,
  };
}

export function toExperiences(
  events: LagendaEvent[],
  collection: Venue[],
): Experience[] {
  const today = formatDateForInput(new Date());

  const currentEvents = events.filter(
    (event) =>
      event.datas.length === 0 ||
      getUpcomingDates(event.datas, today).length > 0,
  );

  const convertedEvents = currentEvents.map((event) =>
    toExperience(event, collection, today),
  );
  return convertedEvents;
}
