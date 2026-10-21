import { divIcon } from "leaflet";

export const experienceIcon = divIcon({
  className: "vento-experience-marker",
  html: '<span aria-hidden="true">●</span>',
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -24],
});

export const selectedExperienceIcon = divIcon({
  className: "vento-experience-marker vento-experience-marker-selected",
  html: '<span aria-hidden="true">●</span>',
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -24],
});