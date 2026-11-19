import { useEffect, useMemo, useRef } from "react";

import { Marker, Popup, useMap } from "react-leaflet";
import type { Marker as LeafletMarker } from "leaflet";

import type { Experience } from "../types/experience";

import { createExperienceIcon } from "../utils/mapIcons";

type ExperienceMarkerProps = {
  experience: Experience;
  onSelect: (id: string) => void;
  isSelected: boolean;
  mapFocusRequest: number;
};

function ExperienceMarker({
  experience,
  onSelect,
  isSelected,
  mapFocusRequest,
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

    const openWindow = () => marker.openPopup();

    if (isSelected) {
      map.invalidateSize();
      map.once("moveend", openWindow);
      map.setView(
        [experience.coordinates.latitude, experience.coordinates.longitude],
        map.getZoom(),
        { animate: true },
      );
    } else {
      marker.closePopup();
    }
    return () => {
      map.off("moveend", openWindow);
    };
  }, [
    isSelected,
    mapFocusRequest,
    map,
    experience.coordinates.latitude,
    experience.coordinates.longitude,
  ]);

  return (
    <Marker
      position={[
        experience.coordinates.latitude,
        experience.coordinates.longitude,
      ]}
      eventHandlers={{
        click: () => onSelect(experience.id),
      }}
      ref={markerRef}
      icon={markerIcon}
      alt={experience.title}
      title={experience.title}
    >
      <Popup autoPan={false}>
        <p>{experience.title}</p>
        <p>Posição fictícia para demonstração.</p>
      </Popup>
    </Marker>
  );
}

export default ExperienceMarker;
