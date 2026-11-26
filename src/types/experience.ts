import type { Coordinates } from "./location";

export type Experience = {
  id: string;
  title: string;
  category: string;
  location: string;
  kind: "event" | "place";
  description?: string;
  sourceUrl?: string;
  startsAt?: string;
  coordinates?: Coordinates;
  image?: {
    src: string;
    alt: string;
  };
  dates?: string[];
  timeLabel?: string;
};
