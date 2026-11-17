import type { Coordinates } from "../types/location";

export function calculateDistanceKm(
  origin: Coordinates,
  destination: Coordinates,
): number {
  const earthRadiusKm = 6371;
  const radiansPerDegree = Math.PI / 180;

  const originLatitude = origin.latitude * radiansPerDegree;
  const destinationLatitude = destination.latitude * radiansPerDegree;

  const latitudeDifference =
    (destination.latitude - origin.latitude) * radiansPerDegree;

  const longitudeDifference =
    (destination.longitude - origin.longitude) * radiansPerDegree;

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(originLatitude) *
      Math.cos(destinationLatitude) *
      Math.sin(longitudeDifference / 2) ** 2;

  const angularDistance = 2 * Math.asin(Math.min(1, Math.sqrt(a)));

  return earthRadiusKm * angularDistance;
}

export function formatDistance(distanceKm: number): string {
  return distanceKm < 1
    ? `${Math.round(distanceKm * 1000)} m`
    : `${distanceKm.toLocaleString("pt-PT", {
        maximumFractionDigits: 1,
      })} km`;
}
