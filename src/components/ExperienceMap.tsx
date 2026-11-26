import {
  AttributionControl,
  Circle,
  CircleMarker,
  MapContainer,
  TileLayer,
  ZoomControl,
} from "react-leaflet";

import MapCenterUpdater from "./MapCenterUpdater";
import ExperienceMarker from "./ExperienceMarker";
import MapSizeUpdater from "./MapSizeUpdater";
import MapControls from "./MapControls";

import type { Coordinates } from "../types/location";
import type { Experience } from "../types/experience";
import MapIcon from "./icons/MapIcon";

type ExperienceMapProps = {
  referenceCoordinates: Coordinates;
  experiences: Experience[];
  radiusKm: number | null;
  onSelectExperience: (id: string) => void;
  selectedExperienceId: string | null;
  mapFocusRequest: number;
  activeFilterCount: number;
  onOpenFilters: () => void;
  isFiltersOpen: boolean;
  isExpanded: boolean;
  onExpandMap: () => void;
};

function ExperienceMap({
  referenceCoordinates,
  experiences,
  radiusKm,
  onSelectExperience,
  selectedExperienceId,
  mapFocusRequest,
  activeFilterCount,
  onOpenFilters,
  isFiltersOpen,
  isExpanded,
  onExpandMap,
}: ExperienceMapProps) {
  return (
    <section
      id="experience-map"
      aria-labelledby="map-title"
      tabIndex={-1}
      className="relative flex flex-col flex-1 min-h-0"
    >
      <h2 id="map-title" className="sr-only">
        Mapa de experiências
      </h2>

      <div className="relative min-h-0 flex-1">
        <p className="items-center flex gap-1.5 pointer-events-none absolute left-4 right-4 top-28 z-10 w-fit max-w-[calc(100%-32px)] rounded-full border border-[#4d4634] bg-[#292a2d]/90 px-2.5 py-1 text-[11px] text-[#d0c6ae] backdrop-blur-md shadow-xs">
          <span
            className="inline-block w-1.5 h-1.5 bg-vento-yellow rounded-full shrink-0"
            aria-hidden="true"
          />
          Demonstração de protótipo - São João da Madeira
        </p>
        {!isFiltersOpen && !isExpanded && (
          <div className="absolute right-4 top-[114px] z-20">
            <MapControls
              activeFilterCount={activeFilterCount}
              onOpenFilters={onOpenFilters}
            />
          </div>
        )}

        {!isFiltersOpen && isExpanded && (
          <button
            type="button"
            onClick={onExpandMap}
            className="absolute right-4 top-12 z-20 h-8 px-2 rounded-full flex items-center justify-center gap-1 bg-[#292a2d]/90 text-[#fff4dd] backdrop-blur-md text-[11px] font-semibold shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
          >
            <span className="text-vento-yellow">
              <MapIcon />
            </span>
            Expandir
          </button>
        )}

        <MapContainer
          center={[
            referenceCoordinates.latitude,
            referenceCoordinates.longitude,
          ]}
          zoom={14}
          scrollWheelZoom={true}
          attributionControl={false}
          zoomControl={false}
          className="vento-map relative z-0 h-full min-h-0 rounded-t-2xl"
        >
          <AttributionControl position="topleft" />
          <ZoomControl position="topright" />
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
                fillOpacity: 0.02,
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
