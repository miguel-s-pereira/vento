import {
  AttributionControl,
  Circle,
  CircleMarker,
  MapContainer,
  TileLayer,
} from "react-leaflet";

import MapCenterUpdater from "./MapCenterUpdater";
import ExperienceMarker from "./ExperienceMarker";
import MapSizeUpdater from "./MapSizeUpdater";

import type { Coordinates } from "../types/location";
import type { Experience } from "../types/experience";

type ExperienceMapProps = {
  referenceCoordinates: Coordinates;
  experiences: Experience[];
  radiusKm: number | null;
  onSelectExperience: (id: string) => void;
  selectedExperienceId: string | null;
  mapFocusRequest: number;
};

function ExperienceMap({
  referenceCoordinates,
  experiences,
  radiusKm,
  onSelectExperience,
  selectedExperienceId,
  mapFocusRequest,
}: ExperienceMapProps) {
  return (
    <section
      id="experience-map"
      aria-labelledby="map-title"
      tabIndex={-1}
      className="flex flex-1 flex-col"
    >
      <h2 id="map-title" className="sr-only">
        Mapa de experiências
      </h2>

      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <details className="open:w-full">
          <summary className="min-h-11 cursor-pointer rounded-lg py-3 text-sm text-vento-muted focus-visible:outline-2 focus-visible:outline-vento-yellow">
            Legenda do mapa
          </summary>

          <p className="mt-2 text-sm text-vento-muted">
            O ponto amarelo indica a referência de demonstração usada nas
            distâncias. Quando escolhes um raio, o círculo delimita a área de
            pesquisa em linha reta.
          </p>
        </details>

        <a
          href="#experience-results"
          className="mb-3 inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-vento-yellow underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-vento-yellow"
        >
          Consultar resultados
        </a>
      </div>

      <div className="relative min-h-72 flex-1">
        <p className="pointer-events-none absolute left-3 right-3 top-28 z-10 w-fit max-w-[calc(100%-1.5rem)] rounded-full border border-vento-yellow/30 bg-vento-surface/90 px-3 py-2 text-xs text-vento-text">
          Demonstração — São João da Madeira
        </p>
        <MapContainer
          center={[
            referenceCoordinates.latitude,
            referenceCoordinates.longitude,
          ]}
          zoom={14}
          scrollWheelZoom={false}
          attributionControl={false}
          className="vento-map relative z-0 h-full min-h-72 rounded-t-2xl"
        >
          <AttributionControl position="topright" />
          <MapCenterUpdater coordinates={referenceCoordinates} />
          <MapSizeUpdater />
          <TileLayer
            url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
            maxZoom={20}
            attribution='&copy; <a href="https://stadiamaps.com/attribution/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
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
              mapFocusRequest={mapFocusRequest}
            />
          ))}
        </MapContainer>
      </div>
    </section>
  );
}

export default ExperienceMap;
