import { AttributionControl, MapContainer, TileLayer } from "react-leaflet";

import type { Coordinates } from "../types/location";

import { categories } from "../data/categories";

export type LocationMapPreviewProps = {
  coordinates: Coordinates;
  category: string;
  onOpenMap: () => void;
};

function LocationMapPreview({
  coordinates,
  category,
  onOpenMap,
}: LocationMapPreviewProps) {
  const findCategory = categories.find((item) => item.category === category);

  return (
    <div className="relative h-44 w-full rounded-lg overflow-hidden mt-2">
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
          url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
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

      <div className="absolute z-10 bottom-2.5 left-2.5 right-2.5 flex items-center justify-between bg-[#0d0e11]/90 backdrop-blur-md rounded-lg px-3 py-1.5 gap-2.5 text-[11px] font-medium leading-[14px] tracking-[0.04em]">
        <p className="min-w-0 truncate">Localização aproximada</p>
        <button
          type="button"
          onClick={onOpenMap}
          className="shrink-0 min-h-11 text-vento-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
        >
          Ver mapa ampliado
        </button>
      </div>
    </div>
  );
}

export default LocationMapPreview;
