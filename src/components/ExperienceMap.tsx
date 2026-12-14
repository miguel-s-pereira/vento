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
import MapControls from "./MapControls";

import type { Coordinates } from "../types/location";
import type { Experience } from "../types/experience";
import type { MapTheme } from "../types/mapTheme";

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
  mapTheme: MapTheme;
  onToggleMapTheme: () => void;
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
  mapTheme,
  onToggleMapTheme,
}: ExperienceMapProps) {
  const referencePointColor = mapTheme === "light" ? "#DC2626" : "#FFD447";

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

      <div
        className={`relative min-h-0 flex-1 ${mapTheme === "light" ? "vento-map-light" : ""}`}
      >
        <MapContainer
          center={[
            referenceCoordinates.latitude,
            referenceCoordinates.longitude,
          ]}
          zoom={14}
          scrollWheelZoom={true}
          attributionControl={false}
          zoomControl={false}
          doubleClickZoom={false}
          className="vento-map relative z-0 h-full min-h-0 rounded-t-2xl vento-map-main"
        >
          {!isFiltersOpen && !isExpanded && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 z-[1000]">
              <MapControls
                activeFilterCount={activeFilterCount}
                onOpenFilters={onOpenFilters}
                referenceCoordinates={referenceCoordinates}
                mapTheme={mapTheme}
                onToggleMapTheme={onToggleMapTheme}
              />
            </div>
          )}
          <AttributionControl position="topleft" />
          <MapCenterUpdater coordinates={referenceCoordinates} />
          <MapSizeUpdater />
          <TileLayer
            url={
              mapTheme === "light"
                ? `https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.png`
                : `https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png`
            }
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
              color: referencePointColor,
              fillColor: referencePointColor,
              fillOpacity: 1,
            }}
            interactive={false}
          />
          {experiences.map(
            (experience) =>
              experience.coordinates && (
                <ExperienceMarker
                  key={experience.id}
                  experience={experience}
                  onSelect={onSelectExperience}
                  isSelected={experience.id === selectedExperienceId}
                  mapFocusRequest={mapFocusRequest}
                  coordinates={experience.coordinates}
                />
              ),
          )}
        </MapContainer>
      </div>
    </section>
  );
}

export default ExperienceMap;
