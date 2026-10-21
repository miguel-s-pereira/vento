import { MapContainer, TileLayer } from "react-leaflet";
import type { Coordinates } from "../types/location";

import MapCenterUpdater from "./MapCenterUpdater";

type ExperienceMapProps = {
  referenceCoordinates: Coordinates;
};

function ExperienceMap({ referenceCoordinates }: ExperienceMapProps) {
  return (
    <section aria-labelledby="map-title">
      <h2 id="map-title" className="mb-3 text-xl font-semibold text-vento-text">
        Mapa de experiências
      </h2>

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
      </MapContainer>
    </section>
  );
}

export default ExperienceMap;
