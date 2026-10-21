import { divIcon } from "leaflet";

export function getCategorySymbol(category: string): string {
  switch (category) {
    case "Música":
      return "♪";
    case "Arte":
      return "✦";
    case "Cultura":
      return "▥";
    case "Desporto":
      return "⚽";
    default:
      return "●";
  }
}

export function createExperienceIcon(category: string, isSelected: boolean) {
  const symbol = getCategorySymbol(category);

  return divIcon({
    className: isSelected
      ? "vento-experience-marker vento-experience-marker-selected"
      : "vento-experience-marker",
    html: `<span aria-hidden="true">${symbol}</span>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -24],
  });
}
