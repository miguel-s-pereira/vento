import { useEffect, useRef } from "react";

import { Icon } from "leaflet";
import { Marker, Popup } from "react-leaflet";
import type { Marker as LeafletMarker } from "leaflet";

import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";
import type { Experience } from "../types/experience";

const experienceIcon = new Icon({
  iconUrl: markerIconUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

type ExperienceMarkerProps = {
  experience: Experience;
  onSelect: (id: string) => void;
  isSelected: boolean;
};

function ExperienceMarker({
  experience,
  onSelect,
  isSelected,
}: ExperienceMarkerProps) {
  const markerRef = useRef<LeafletMarker | null>(null);

  useEffect(() => {
    const marker = markerRef.current;

    if (!marker) return;

    if (isSelected) {
      marker.openPopup();
    } else {
      marker.closePopup();
    }
  }, [isSelected]);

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
      icon={experienceIcon}
      alt={experience.title}
      title={experience.title}
    >
      <Popup>
        <p>{experience.title}</p>
        <p>Posição fictícia para demonstração.</p>
      </Popup>
    </Marker>
  );
}

export default ExperienceMarker;
