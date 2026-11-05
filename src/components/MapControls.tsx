import TuneIcon from "./icons/TuneIcon";
import ExploreIcon from "./icons/ExploreIcon";
import MyLocationIcon from "./icons/MyLocationIcon";
import LayersIcon from "./icons/LayersIcon";

type MapControlsProps = {
  activeFilterCount: number;
  onOpenFilters: () => void;
};

function MapControls({ activeFilterCount, onOpenFilters }: MapControlsProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
    <button
      type="button"
      onClick={onOpenFilters}
      aria-label={`Ajustar filtros. Filtros ativos: ${activeFilterCount}`}
      className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
    >
      <TuneIcon />
    </button>

    <button
      type="button"
      disabled
      aria-label="Orientar mapa para norte"
      className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
    >
      <ExploreIcon />
    </button>

    <button
      type="button"
      disabled
      aria-label="Recentrar no ponto de demonstração"
      className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
    >
      <MyLocationIcon />
    </button>

    <button
      type="button"
      disabled
      aria-label="Camadas do mapa"
      className="w-11 h-11 flex items-center justify-center bg-vento-surface/90 rounded-full border border-[#4d4634]/60 text-[#d0c6ae] backdrop-blur-md shadow-lg hover:text-[#e3e2e6] active:bg-[#292a2d] active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-vento-yellow focus-visible:outline-offset-2"
    >
      <LayersIcon />
    </button>
    </div>
  );
}

export default MapControls;
