import type { Coordinates } from "./location";

export type Venue = {
  id: string;
  title: string;
  sourceUrl?: string;
  coordinates: Coordinates;
};
