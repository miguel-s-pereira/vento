export type Experience = {
  id: string;
  title: string;
  category: string;
  location: string;
  kind: "event" | "place";
  description: string;
  sourceUrl?: string;
  startsAt?: string;
};