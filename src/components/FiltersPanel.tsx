import DateFilter from "./DateFilter";
import InterestFilter from "./InterestFilter";
import LocationSelector from "./LocationSelector";
import RadiusFilter from "./RadiusFilter";

import type { DateRange } from "../types/dateFilter";
import type { ReferenceLocation } from "../types/location";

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
  return (
    <section
      aria-labelledby="filters-title"
      className="absolute inset-x-0 bottom-0 z-30 max-h-[85%] overflow-y-auto rounded-t-3xl bg-vento-surface p-4 text-vento-text"
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-3 h-1 w-9 rounded-full bg-vento-muted/40"
      />

      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar filtros"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-vento-elevated text-xl"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="min-w-0 flex-1">
          <h2 id="filters-title" className="text-lg font-semibold">
            Filtros de descoberta
          </h2>
          <p className="mt-1 text-sm text-vento-muted">
            Ajusta a tua descoberta local
          </p>
        </div>

        <button
          type="button"
          onClick={onClearFilters}
          className="min-h-11 shrink-0 rounded-lg px-2 text-sm font-medium text-vento-muted focus-visible:outline-2 focus-visible:outline-vento-yellow"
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

        <DateFilter value={selectedDateRange} onValueChange={onDateChange} />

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
          disabled={
            selectedCategories.length === 0 &&
            selectedDateRange === null &&
            selectedRadiusKm === null
          }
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
            distâncias. Quando escolhes um raio, o círculo delimita a área de
            pesquisa em linha reta.
          </p>
        </details>
      </div>
    </section>
  );
}

export default FiltersPanel;
