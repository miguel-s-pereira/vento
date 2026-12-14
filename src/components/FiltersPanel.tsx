import DateFilter from "./DateFilter";
import InterestFilter from "./InterestFilter";
import LocationSelector from "./LocationSelector";
import RadiusFilter from "./RadiusFilter";

import type { DateRange } from "../types/dateFilter";
import type { ReferenceLocation } from "../types/location";
import NavigationIcon from "./icons/NavigationIcon";
import CloseIcon from "./icons/CloseIcon";
import TuneIcon from "./icons/TuneIcon";
import RestartAltIcon from "./icons/RestartAltIcon";

export type FiltersPanelProps = {
  locations: ReferenceLocation[];
  selectedLocationId: string;
  selectedCategories: string[];
  selectedDateRange: DateRange | null;
  selectedRadiusKm: number | null;
  onLocationChange: (id: string) => void;
  onToggleCategory: (category: string) => void;
  onDateChange: (value: DateRange | null) => void;
  onRadiusChange: (value: number | null) => void;
  onClearFilters: () => void;
  onClose: () => void;
  resultCount: number;
  onResetFilters: () => void;
};

function FiltersPanel({
  locations,
  selectedLocationId,
  selectedCategories,
  selectedDateRange,
  selectedRadiusKm,
  onLocationChange,
  onToggleCategory,
  onDateChange,
  onRadiusChange,
  onClearFilters,
  onClose,
  resultCount,
  onResetFilters,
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

      <div className="flex flex-col absolute inset-x-0 text-vento-text pt-2 border border-vento-elevated bottom-0 z-10 h-[85%] overflow-hidden rounded-t-[28px] bg-vento-surface shadow-[0_-8px_32px_rgba(0,0,0,0.7)]">
        <div
          aria-hidden="true"
          className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#343538]/80"
        />

        <div className="mb-4 flex items-center gap-2 px-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar filtros"
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-[#292a2d] text-xl focus-visible:outline-2 focus-visible:outline-vento-yellow"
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
            className="min-h-11 shrink-0 rounded-lg p-1 text-xs font-semibold tracking-[0.03em] text-[#d0c6ae] focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50"
          >
            Limpar
          </button>
        </div>

        <section
          aria-labelledby="filters-title"
          className="flex flex-col flex-1 overflow-hidden min-h-0 pt-2 px-4 pb-4 text-vento-text"
        >
          <div className="space-y-6 overflow-y-auto flex-1 min-h-0 px-0.5 py-2">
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
              />
            </div>
          </div>
        </section>

        <div className="shrink-0 flex flex-col gap-2 px-4 pt-4 pb-1 bg-vento-surface/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-12 rounded-xl flex items-center justify-center gap-1 text-base font-semibold leading-[22px] tracking-[-0.01em] bg-vento-yellow px-4 py-2 text-[#735b00] shadow-[0_0_16px_rgba(255,212,71,0.25)] hover:bg-[#ecc236] active:scale-98 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
          >
            <TuneIcon />
            {resultCount === 1
              ? `Aplicar filtros (${resultCount} experiência)`
              : `Aplicar filtros (${resultCount} experiências)`}
          </button>
          <button
            type="button"
            onClick={onResetFilters}
            className="w-full h-10 bg-transparent rounded-xl flex items-center justify-center gap-1 text-xs font-semibold leading-[16px] tracking-[0.03em] text-[#c4c6cf] hover:text-[#fff4dd] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
          >
            <RestartAltIcon />
            Repor predefinições
          </button>
        </div>
      </div>
    </div>
  );
}

export default FiltersPanel;
