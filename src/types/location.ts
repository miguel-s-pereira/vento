export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type ReferenceLocation = {
  id: string;
  label: string;
  coordinates: Coordinates;
  shortLabel: string;
  city: string;
  country: string;
};
