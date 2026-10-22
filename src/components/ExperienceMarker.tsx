import { useEffect, useMemo, useRef } from "react";

import { Marker, Popup } from "react-leaflet";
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
  const markerRef = useRef<LeafletMarker | null>(null);

  const markerIcon = useMemo(
    () => createExperienceIcon(experience.category, isSelected),
    [experience.category, isSelected],
  );

  useEffect(() => {
    const marker = markerRef.current;

    if (!marker) return;

    if (isSelected) {
      marker.openPopup();
    } else {
      marker.closePopup();
    }
  }, [isSelected, mapFocusRequest]);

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
      <Popup
        autoPanPaddingTopLeft={[12, 160]}
        autoPanPaddingBottomRight={[12, 32]}
      >
        <p>{experience.title}</p>
        <p>Posição fictícia para demonstração.</p>
      </Popup>
    </Marker>
  );
}

export default ExperienceMarker;
