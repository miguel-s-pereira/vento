import DateFilter from "./DateFilter";
import InterestFilter from "./InterestFilter";
import LocationSelector from "./LocationSelector";
import RadiusFilter from "./RadiusFilter";

import type { DateRange } from "../types/dateFilter";
import type { ReferenceLocation } from "../types/location";
import NavigationIcon from "./icons/NavigationIcon";
import CloseIcon from "./icons/CloseIcon";

export type FiltersPanelProps = {
  locations: ReferenceLocation[];
  selectedLocationId: string;
  selectedCategories: string[];
  selectedDateRange: DateRange | null;
  selectedRadiusKm: number | null;
  onLocationChange: (id: string) => void;
  onToggleCategory: (category: string) => void;
  onClearCategories: () => void;
  onDateChange: (value: DateRange | null) => void;
  onRadiusChange: (value: number | null) => void;
  onClearFilters: () => void;
  onClose: () => void;
};

function FiltersPanel({
  locations,
  selectedLocationId,
  selectedCategories,
  selectedDateRange,
  selectedRadiusKm,
  onLocationChange,
  onToggleCategory,
  onClearCategories,
  onDateChange,
  onRadiusChange,
  onClearFilters,
  onClose,
}: FiltersPanelProps) {
  const inactiveFilters =
    selectedCategories.length === 0 &&
    selectedDateRange === null &&
    selectedRadiusKm === null;
  return (
    <div className="absolute inset-0 z-30">
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-black/40" />

      <div className="pointer-events-none absolute inset-x-4 top-[7.5%] z-10 flex -translate-y-1/2 justify-center">
        <p className="flex items-center gap-1 rounded-full bg-[#292a2d]/90 shadow-lg px-4 py-1 text-[11px] font-medium leading-[14px] tracking-[0.04em] text-vento-text">
          <NavigationIcon />A explorar São João da Madeira
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 h-[85%] overflow-hidden rounded-t-[28px] bg-vento-surface shadow-[0_-8px_32px_rgba(0,0,0,0.7)]">
        <section
          aria-labelledby="filters-title"
          className="h-full overflow-y-auto pt-2 px-4 pb-4 text-vento-text"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#343538]/80"
          />

          <div className="mb-4 flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar filtros"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#292a2d] text-xl"
            >
              <CloseIcon />
            </button>

            <div className="min-w-0 flex-1">
              <h2
                id="filters-title"
                className="text-base font-semibold leading-[22px] tracking-[-0.01em] text-[#fff4dd]"
              >
                Filtros de descoberta
              </h2>
              <p className="text-xs font-normal tracking-[0.01em] text-[#d0c6ae]">
                Ajusta a tua descoberta local
              </p>
            </div>

            <button
              type="button"
              disabled={inactiveFilters}
              onClick={onClearFilters}
              className="shrink-0 rounded-lg p-1 text-xs font-semibold tracking-[0.03em] text-[#d0c6ae] focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50"
            >
              Limpar
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <LocationSelector
                locations={locations}
                value={selectedLocationId}
                onValueChange={onLocationChange}
              />
            </div>

            <div>
              <RadiusFilter
                value={selectedRadiusKm}
                onValueChange={onRadiusChange}
              />
            </div>

            <DateFilter
              value={selectedDateRange}
              onValueChange={onDateChange}
            />

            <div>
              <InterestFilter
                selectedCategories={selectedCategories}
                onToggleCategory={onToggleCategory}
                onClear={onClearCategories}
              />
            </div>

            <button
              type="button"
              onClick={onClearFilters}
              disabled={inactiveFilters}
              className="min-h-11 rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
            >
              Limpar todos os filtros
            </button>
            <details className="mt-4">
              <summary className="min-h-11 cursor-pointer rounded-lg py-3 text-sm text-vento-muted focus-visible:outline-2 focus-visible:outline-vento-yellow">
                Legenda do mapa
              </summary>

              <p className="mt-2 text-sm text-vento-muted">
                O ponto amarelo indica a referência de demonstração usada nas
                distâncias. Quando escolhes um raio, o círculo delimita a área
                de pesquisa em linha reta.
              </p>
            </details>
          </div>
        </section>
      </div>
    </div>
  );
}

export default FiltersPanel;
