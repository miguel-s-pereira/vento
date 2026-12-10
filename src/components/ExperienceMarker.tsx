import { useEffect, useMemo, useRef } from "react";

import { Marker, useMap } from "react-leaflet";
import type { Marker as LeafletMarker } from "leaflet";

import type { Experience } from "../types/experience";
import type { Coordinates } from "../types/location";

import { createExperienceIcon } from "../utils/mapIcons";

type ExperienceMarkerProps = {
  experience: Experience;
  onSelect: (id: string) => void;
  isSelected: boolean;
  mapFocusRequest: number;
  coordinates: Coordinates;
};

function ExperienceMarker({
  experience,
  onSelect,
  isSelected,
  mapFocusRequest,
  coordinates,
}: ExperienceMarkerProps) {
  const map = useMap();

  const markerRef = useRef<LeafletMarker | null>(null);

  const markerIcon = useMemo(
    () => createExperienceIcon(experience.category, isSelected),
    [experience.category, isSelected],
  );

  useEffect(() => {
    const marker = markerRef.current;

    if (!marker) return;

    if (isSelected) {
      map.invalidateSize();
      map.setView(
        [coordinates.latitude, coordinates.longitude],
        map.getZoom(),
        { animate: true },
      );
    }
  }, [
    isSelected,
    mapFocusRequest,
    map,
    coordinates.latitude,
    coordinates.longitude,
  ]);

  return (
    <Marker
      position={[coordinates.latitude, coordinates.longitude]}
      eventHandlers={{
        click: () => onSelect(experience.id),
      }}
      ref={markerRef}
      icon={markerIcon}
      alt={experience.title}
      title={experience.title}
    ></Marker>
  );
}

export default ExperienceMarker;
