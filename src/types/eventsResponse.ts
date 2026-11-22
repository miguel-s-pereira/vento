import type { Experience } from "./experience";

export type EventsResponse = {
  totalEvents: number;
  eventsWithoutCoordinates: number;
  convertedSjmFilter: Experience[];
};
