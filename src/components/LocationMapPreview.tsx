import { AttributionControl, MapContainer, TileLayer } from "react-leaflet";

import type { Coordinates } from "../types/location";
import type { MapTheme } from "../types/mapTheme";

import { categories } from "../data/categories";

export type LocationMapPreviewProps = {
  coordinates: Coordinates;
  category: string;
  referenceLabel: string;
  mapTheme: MapTheme;
};

function LocationMapPreview({
  coordinates,
  category,
  referenceLabel,
  mapTheme,
}: LocationMapPreviewProps) {
  const findCategory = categories.find((item) => item.category === category);

  return (
    <figure>
      <div
        className={`relative h-44 w-full rounded-lg overflow-hidden mt-2 ${mapTheme === "light" ? "vento-map-light" : ""}`}
      >
        <MapContainer
          center={[coordinates.latitude, coordinates.longitude]}
          zoom={15}
          zoomControl={false}
          scrollWheelZoom={false}
          dragging={false}
          doubleClickZoom={false}
          touchZoom={false}
          boxZoom={false}
          keyboard={false}
          attributionControl={false}
          className="vento-map relative z-0 h-full w-full min-h-0"
        >
          <AttributionControl position="topright" />

          <TileLayer
            url={
              mapTheme === "light"
                ? `https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.png`
                : `https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png`
            }
            maxZoom={20}
            attribution='&copy; <a href="https://stadiamaps.com/attribution/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
        </MapContainer>

        <div
          aria-hidden="true"
          className="absolute flex items-center justify-center z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="absolute size-10 rounded-full bg-vento-yellow/30 motion-safe:animate-ping"></div>
          <div className="relative w-9 h-9 flex items-center justify-center bg-vento-yellow rounded-full shadow-lg">
            {findCategory?.symbol && (
              <span
                className="font-icons text-[20px] text-[#735b00] font-normal tracking-normal leading-none"
                aria-hidden="true"
              >
                {findCategory.symbol}
              </span>
            )}
          </div>
        </div>
      </div>

      <figcaption className="mt-2 text-xs leading-4 text-vento-muted">
        Localização aproximada. Distâncias calculadas a partir de{" "}
        {referenceLabel}.
      </figcaption>
    </figure>
  );
}

export default LocationMapPreview;
