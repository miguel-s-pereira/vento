import type { LagendaEvent } from "../types/lagendaEvent";
import type { Coordinates } from "../types/location";
import type { Venue } from "../types/venue";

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
