import { CircleMarker, MapContainer, TileLayer } from "react-leaflet";

import MapCenterUpdater from "./MapCenterUpdater";
import ExperienceMarker from "./ExperienceMarker";

import type { Coordinates } from "../types/location";
import type { Experience } from "../types/experience";

type ExperienceMapProps = {
  referenceCoordinates: Coordinates;
  experiences: Experience[];
};

function ExperienceMap({
  referenceCoordinates,
  experiences,
}: ExperienceMapProps) {
  return (
    <section aria-labelledby="map-title">
      <h2 id="map-title" className="mb-3 text-xl font-semibold text-vento-text">
        Mapa de experiências
      </h2>

      <p className="mb-3 text-sm text-vento-muted">
        O ponto amarelo indica a referência de demonstração usada nas
        distâncias.
      </p>

      <MapContainer
        center={[referenceCoordinates.latitude, referenceCoordinates.longitude]}
        zoom={14}
        scrollWheelZoom={false}
        className="relative z-0 h-80 rounded-2xl"
      >
        <MapCenterUpdater coordinates={referenceCoordinates} />
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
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
          <ExperienceMarker key={experience.id} experience={experience} />
        ))}
      </MapContainer>
    </section>
  );
}

export default ExperienceMap;
