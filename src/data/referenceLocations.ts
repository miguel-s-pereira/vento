import type { ReferenceLocation } from "../types/location";

export const defaultReferenceLocation: ReferenceLocation = {
  id: "sjm-demo",
  label: "São João da Madeira · Ponto de demonstração",
  coordinates: {
    latitude: 40.9,
    longitude: -8.49,
  },
  shortLabel: "Ponto A · Demo",
  city: "São João da Madeira",
  country: "Portugal",
};

export const referenceLocations: ReferenceLocation[] = [
  defaultReferenceLocation,
  {
    id: "sjm-demo-b",
    label: "São João da Madeira · Ponto de demonstração B",
    coordinates: {
      latitude: 40.92,
      longitude: -8.49,
    },
    shortLabel: "Ponto B · Demo",
    city: "São João da Madeira",
    country: "Portugal",
  },
];
