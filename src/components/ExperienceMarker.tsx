import { Icon } from "leaflet";
import { Marker, Popup } from "react-leaflet";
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
};

function ExperienceMarker({ experience, onSelect }: ExperienceMarkerProps) {
  return (
    <Marker
      position={[
        experience.coordinates.latitude,
        experience.coordinates.longitude,
      ]}
      eventHandlers={{
        click: () => onSelect(experience.id),
      }}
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
