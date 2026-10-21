import { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { Coordinates } from "../types/location";

type MapCenterUpdaterProps = {
  coordinates: Coordinates;
};

function MapCenterUpdater({ coordinates }: MapCenterUpdaterProps) {
  const map = useMap();
  const { latitude, longitude } = coordinates;

  useEffect(() => {
    map.setView([latitude, longitude], map.getZoom());
  }, [map, latitude, longitude]);

  return null;
}

export default MapCenterUpdater;