import {
  AttributionControl,
  Circle,
  CircleMarker,
  MapContainer,
  TileLayer,
} from "react-leaflet";

import MapCenterUpdater from "./MapCenterUpdater";
import ExperienceMarker from "./ExperienceMarker";

import type { Coordinates } from "../types/location";
import type { Experience } from "../types/experience";

type ExperienceMapProps = {
  referenceCoordinates: Coordinates;
  experiences: Experience[];
  radiusKm: number | null;
  onSelectExperience: (id: string) => void;
  selectedExperienceId: string | null;
};

function ExperienceMap({
  referenceCoordinates,
  experiences,
  radiusKm,
  onSelectExperience,
  selectedExperienceId,
}: ExperienceMapProps) {
  return (
    <section id="experience-map" aria-labelledby="map-title" tabIndex={-1}>
      <h2 id="map-title" className="mb-3 text-xl font-semibold text-vento-text">
        Mapa de experiências
      </h2>

      <p className="mb-3 text-sm text-vento-muted">
        O ponto amarelo indica a referência de demonstração usada nas
        distâncias. Quando escolhes um raio, o círculo delimita a área de
        pesquisa em linha reta.
      </p>

      <a
        href="#experience-results"
        className="mb-3 inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-vento-yellow underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        Consultar resultados
      </a>

      <MapContainer
        center={[referenceCoordinates.latitude, referenceCoordinates.longitude]}
        zoom={14}
        scrollWheelZoom={false}
        attributionControl={false}
        className="relative z-0 h-80 rounded-t-2xl"
      >
        <AttributionControl position="topright" />
        <MapCenterUpdater coordinates={referenceCoordinates} />
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {radiusKm !== null && (
          <Circle
            center={[
              referenceCoordinates.latitude,
              referenceCoordinates.longitude,
            ]}
            radius={radiusKm * 1000}
            pathOptions={{
              color: "#FFD447",
              fillColor: "#FFD447",
              fillOpacity: 0.08,
              weight: 2,
            }}
            interactive={false}
          />
        )}
        <CircleMarker
          center={[
            referenceCoordinates.latitude,
            referenceCoordinates.longitude,
          ]}
          radius={8}
          pathOptions={{
            color: "#FFD447",
            fillColor: "#FFD447",
            fillOpacity: 1,
          }}
          interactive={false}
        />
        {experiences.map((experience) => (
          <ExperienceMarker
            key={experience.id}
            experience={experience}
            onSelect={onSelectExperience}
            isSelected={experience.id === selectedExperienceId}
          />
        ))}
      </MapContainer>
    </section>
  );
}

export default ExperienceMap;
