import ExperienceCard from "./ExperienceCard";
import ExperiencePreview from "./ExperiencePreview";

import type { Experience } from "../types/experience";
import type { Coordinates } from "../types/location";
import type { DateRange } from "../types/dateFilter";

import { calculateDistanceKm } from "../utils/distance";
import { formatShortDate } from "../utils/date";
import DoubleArrowUpIcon from "./icons/DoubleArrowUpIcon";
import CloseIcon from "./icons/CloseIcon";
import AddIcon from "./icons/AddIcon";
import MapIcon from "./icons/MapIcon";

type ResultsPanelProps = {
  city: string;
  experiences: Experience[];
  referenceCoordinates: Coordinates;
  selectedExperienceId: string | null;
  onSelectExperience: (id: string) => void;
  onOpenDetails: (id: string) => void;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onClearFilters: () => void;
  radiusKm: number | null;
  onClearRadiusKm: () => void;
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  selectedDateRange: DateRange | null;
  onClearDate: () => void;
  onOpenFilters: () => void;
  isLoading: boolean;
  loadError: string;
  onRetry: () => void;
  onClearSelection: () => void;
};

function ResultsPanel({
  city,
  experiences,
  referenceCoordinates,
  selectedExperienceId,
  onSelectExperience,
  onOpenDetails,
  isExpanded,
  onToggleExpanded,
  onClearFilters,
  radiusKm,
  onClearRadiusKm,
  selectedCategories,
  onToggleCategory,
  selectedDateRange,
  onClearDate,
  onOpenFilters,
  isLoading,
  loadError,
  onRetry,
  onClearSelection,
}: ResultsPanelProps) {
  const locatedExperiences = experiences.filter(
    (experience) => experience.coordinates,
  );

  const unlocatedExperiences = experiences.filter(
    (experience) => !experience.coordinates,
  );

  const selectedExperience = experiences.find(
    (experience) => experience.id === selectedExperienceId,
  );

  return (
    <section
      aria-labelledby="results-title"
      className={`pt-2 px-4 text-vento-text flex flex-col min-h-0 ${
        isExpanded
          ? "bg-[#1b1b1f] rounded-t-[28px]"
          : "bg-vento-surface rounded-t-3xl"
      }`}
      id="experience-results"
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className={`mx-auto mb-2 h-1 w-10 rounded-full shrink-0 ${
          isExpanded ? "bg-[#343538]" : "bg-[#464950]"
        }`}
      />
      <div
        className={`min-h-0 overflow-y-auto ${
          isExpanded ? "pb-32" : "pb-6"
        }`}
      >
        <div
          className="flex items-center justify-between gap-2"
          role="status"
          aria-atomic="true"
        >
          <div className="flex items-center gap-1 min-w-0">
            {!isExpanded && (
              <span
                className="inline-block w-2 h-2 bg-vento-yellow rounded-full shrink-0"
                aria-hidden="true"
              />
            )}

            <h2
              id="results-title"
              className={`font-semibold text-[#fff4dd] ${
                isExpanded
                  ? "text-2xl leading-[30px] tracking-[-0.025em]"
                  : "text-base leading-[22px] tracking-[-0.01em] truncate"
              }`}
            >
              {isLoading
                ? "A carregar experiências..."
                : loadError !== ""
                  ? "Não foi possível carregar"
                  : isExpanded
                    ? "Experiências encontradas"
                    : experiences.length > 1
                      ? `${experiences.length} experiências`
                      : experiences.length === 1
                        ? `${experiences.length} experiência`
                        : "Sem resultados"}
            </h2>
          </div>

          {isExpanded ? (
            <p className="shrink-0 rounded-full bg-vento-yellow/15 px-2 py-1 flex items-center gap-1.5 text-xs font-semibold leading-[16px] tracking-[0.03em] text-vento-yellow shadow-xs">
              <span
                className="inline-block w-2 h-2 bg-vento-yellow rounded-full shrink-0"
                aria-hidden="true"
              />
              {experiences.length !== 1
                ? `${experiences.length} experiências`
                : `${experiences.length} experiência`}
            </p>
          ) : (
            <p className="shrink-0 rounded-full bg-[#292a2d] px-2 py-0.5 text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#d0c6ae]">
              {city}
            </p>
          )}
        </div>

        {!isExpanded &&
          selectedExperience &&
          selectedExperience.coordinates && (
            <div className="mt-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-vento-muted">
                  Experiência selecionada
                </p>
                <button
                  type="button"
                  aria-label="Fechar preview"
                  onClick={onClearSelection}
                  className="size-11 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
                >
                  <CloseIcon />
                </button>
              </div>
              <ExperiencePreview
                experience={selectedExperience}
                distanceKm={calculateDistanceKm(
                  referenceCoordinates,
                  selectedExperience.coordinates,
                )}
                onOpenDetails={onOpenDetails}
              />
            </div>
          )}

        {isExpanded && (
          <div className="flex items-center gap-2 mt-2">
            <div className="flex flex-1 min-w-0 gap-1 py-1 overflow-x-auto">
              {selectedDateRange && (
                <button
                  type="button"
                  aria-label="Remover filtro de data"
                  onClick={onClearDate}
                  className="h-8 px-2 flex items-center justify-center gap-1 bg-vento-yellow rounded-full text-xs font-semibold leading-[16px] tracking-[0.03em] text-[#735b00] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
                >
                  {selectedDateRange.start === selectedDateRange.end
                    ? formatShortDate(selectedDateRange.start)
                    : `${formatShortDate(selectedDateRange.start)} - ${formatShortDate(selectedDateRange.end)}`}
                  <CloseIcon size={14} />
                </button>
              )}

              {selectedCategories.map((category) => (
                <button
                  type="button"
                  key={category}
                  aria-label={`Remover filtro de ${category}`}
                  onClick={() => onToggleCategory(category)}
                  className="h-8 px-2 flex items-center justify-center gap-1 bg-vento-yellow rounded-full text-xs font-semibold leading-[16px] tracking-[0.03em] text-[#735b00] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
                >
                  {category}
                  <CloseIcon size={14} />
                </button>
              ))}

              {radiusKm !== null && (
                <button
                  type="button"
                  aria-label="Remover filtro de distância"
                  onClick={onClearRadiusKm}
                  className="h-8 px-2 flex items-center justify-center gap-1 bg-vento-yellow rounded-full text-xs font-semibold leading-[16px] tracking-[0.03em] text-[#735b00] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
                >
                  Até {radiusKm} km
                  <CloseIcon size={14} />
                </button>
              )}

              <button
                type="button"
                onClick={onOpenFilters}
                className="h-8 px-2 flex items-center justify-center gap-1 bg-[#1f1f23] rounded-full text-xs font-semibold leading-[16px] tracking-[0.03em] text-[#c4c6cf] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
              >
                <AddIcon />
                Mais filtros
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                aria-label="Limpar todos os filtros"
                onClick={onClearFilters}
                className="flex items-center justify-center min-h-11 px-2 gap-0.5 text-xs font-semibold leading-[16px] tracking-[0.03em] text-[#c4c6cf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
              >
                Limpar
                <CloseIcon size={14} />
              </button>
            </div>
          </div>
        )}

        {!isLoading && loadError === "" && isExpanded && (
          <p className="text-vento-muted text-xs">
            {locatedExperiences.length} com localização no mapa ·{" "}
            {unlocatedExperiences.length} com localização por confirmar
          </p>
        )}

        {!isLoading && loadError === "" && experiences.length === 0 && (
          <>
            <p className="mt-4 text-sm text-vento-muted">
              Não há experiências que correspondam aos filtros selecionados.
            </p>
            <button
              type="button"
              onClick={onOpenFilters}
              className="mt-3 flex min-h-11 w-full items-center justify-center rounded-xl bg-vento-yellow px-4 py-2 text-xs font-semibold leading-4 tracking-[0.03em] text-[#735b00] hover:bg-[#ecc236] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
            >
              Ajustar filtros
            </button>
          </>
        )}

        {!isLoading && loadError !== "" && (
          <>
            <p role="alert" className="mt-4 text-sm text-vento-muted">
              {loadError}
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 flex min-h-11 w-full items-center justify-center rounded-xl bg-vento-yellow px-4 py-2 text-xs font-semibold leading-4 tracking-[0.03em] text-[#735b00] hover:bg-[#ecc236] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
            >
              Tentar novamente
            </button>
          </>
        )}

        <div id="expanded-results" hidden={!isExpanded}>
          <ul className="mt-4 flex flex-col gap-4">
            {locatedExperiences.map((experience) => (
              <li
                key={experience.id}
                className={
                  experience.id === selectedExperienceId
                    ? "rounded-xl ring-2 ring-vento-yellow"
                    : ""
                }
              >
                {experience.id === selectedExperienceId && (
                  <p className="px-4 py-2 text-sm font-medium text-vento-yellow">
                    Experiência selecionada
                  </p>
                )}
                <ExperienceCard
                  experience={experience}
                  distanceKm={
                    experience.coordinates
                      ? calculateDistanceKm(
                          referenceCoordinates,
                          experience.coordinates,
                        )
                      : undefined
                  }
                  onSelect={onSelectExperience}
                  onOpenDetails={onOpenDetails}
                />
              </li>
            ))}
          </ul>

          {unlocatedExperiences.length > 0 && (
            <>
              <h3 className="mt-6 text-sm font-semibold">
                Localização por confirmar
              </h3>
              <p className="text-xs text-vento-muted mt-1">
                Não foi possível verificar a distância destas experiências.
              </p>
              <ul className="mt-4 flex flex-col gap-4">
                {unlocatedExperiences.map((experience) => (
                  <li key={experience.id}>
                    <ExperienceCard
                      experience={experience}
                      onSelect={onSelectExperience}
                      onOpenDetails={onOpenDetails}
                    />
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="flex flex-col items-center text-center mt-6 gap-1">
            <div
              aria-hidden="true"
              className="mx-auto mb-1 h-0.5 w-8 rounded-full bg-[#343538]"
            />
            <p className="text-xs font-semibold uppercase leading-[16px] tracking-wider text-[#c4c6cf]">
              Dados:{" "}
              <a
                href="https://lagenda.pt/"
                className="underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
              >
                Lagenda (lagenda.pt)
              </a>{" "}
              ·{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                className="underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
              >
                CC BY 4.0
              </a>{" "}
            </p>
            <p className="text-xs leading-[16px] font-normal tracking-[0.01em] text-[#99907a] max-w-xs">
              Eventos em {city}. Dados selecionados e adaptados para o Vento.
              Distâncias aproximadas em linha reta a partir do ponto de
              referência.
            </p>
          </div>
        </div>

        {!isExpanded && experiences.length > 0 && (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls="expanded-results"
            onClick={onToggleExpanded}
            className="w-full h-12 rounded-xl flex items-center justify-center gap-1 text-base font-semibold leading-[22px] tracking-[-0.01em] bg-vento-yellow px-4 py-2 mt-4 text-[#735b00] shadow-[0_0_16px_rgba(255,212,71,0.25)] hover:bg-[#ecc236] active:scale-98 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
          >
            <DoubleArrowUpIcon />
            <span>Ver experiências ({experiences.length})</span>
          </button>
        )}

        {isExpanded && (
          <a
            onClick={onToggleExpanded}
            href="#experience-map"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex gap-1 h-12 items-center rounded-full bg-vento-yellow px-6 py-2 text-sm font-bold tracking-tight text-[#735b00] whitespace-nowrap shadow-[0_8px_24px_rgba(255,212,71,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
          >
            <MapIcon size={20} />
            Voltar ao mapa
          </a>
        )}
      </div>
    </section>
  );
}

export default ResultsPanel;
