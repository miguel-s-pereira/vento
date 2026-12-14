import { useRef, useEffect } from "react";

import { DomEvent } from "leaflet";

import { useMap } from "react-leaflet";

import TuneIcon from "./icons/TuneIcon";
import MyLocationIcon from "./icons/MyLocationIcon";

import type { Coordinates } from "../types/location";
import type { MapTheme } from "../types/mapTheme";

type MapControlsProps = {
  activeFilterCount: number;
  onOpenFilters: () => void;
  referenceCoordinates: Coordinates;
  mapTheme: MapTheme;
  onToggleMapTheme: () => void;
};

function MapControls({
  activeFilterCount,
  onOpenFilters,
  referenceCoordinates,
  mapTheme,
  onToggleMapTheme,
}: MapControlsProps) {
  const map = useMap();
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const { latitude, longitude } = referenceCoordinates;

  useEffect(() => {
    const actualControls = controlsRef.current;
    if (actualControls === null) {
      return;
    } else {
      DomEvent.disableClickPropagation(actualControls);
    }
  }, []);

  return (
    <div
      ref={controlsRef}
      className="flex flex-col items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={onToggleMapTheme}
        aria-label={
          mapTheme === "light" ? "Ativar mapa escuro" : "Ativar mapa claro"
        }
        className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
      >
        <span aria-hidden="true">{mapTheme === "light" ? "☾" : "☀"}</span>
      </button>
      <button
        type="button"
        onClick={() => map.setView([latitude, longitude], 14)}
        aria-label="Recentrar no ponto de referência"
        className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
      >
        <MyLocationIcon />
      </button>

      <div className="flex flex-col rounded-xl bg-vento-surface/90 text-vento-text border border-[#4d4634]/60">
        <button
          type="button"
          onClick={() => map.zoomIn()}
          aria-label="Aumentar zoom"
          className="w-11 h-11 flex items-center justify-center text-xl border-b border-[#4d4634]/60 focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => map.zoomOut()}
          aria-label="Diminuir zoom"
          className="w-11 h-11 flex items-center justify-center text-xl focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
        >
          -
        </button>
      </div>

      <button
        type="button"
        onClick={onOpenFilters}
        aria-label={`Ajustar filtros. Filtros ativos: ${activeFilterCount}`}
        className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
      >
        <TuneIcon />
      </button>
    </div>
  );
}

export default MapControls;
