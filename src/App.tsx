import { useEffect, useRef, useState } from "react";

import AppHeader from "./components/AppHeader";
import ExperienceMap from "./components/ExperienceMap";
import ResultsPanel from "./components/ResultsPanel";
import DateFilter from "./components/DateFilter";
import InterestFilter from "./components/InterestFilter";
import RadiusFilter from "./components/RadiusFilter";
import LocationSelector from "./components/LocationSelector";
import ExperienceDetails from "./components/ExperienceDetails";

import { experiences } from "./data/experiences";
import {
  defaultReferenceLocation,
  referenceLocations,
} from "./data/referenceLocations";

import type { DateRange } from "./types/dateFilter";

import { formatDateForInput } from "./utils/date";
import { calculateDistanceKm } from "./utils/distance";

function App() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange | null>(
    null,
  );
  const [selectedRadiusKm, setSelectedRadiusKm] = useState<number | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState(
    defaultReferenceLocation.id,
  );
  const [selectedExperienceId, setSelectedExperienceId] = useState<
    string | null
  >(null);
  const [detailsExperienceId, setDetailsExperienceId] = useState<string | null>(
    null,
  );
  const [mapFocusRequest, setMapFocusRequest] = useState(0);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const selectedLocation =
    referenceLocations.find((location) => location.id === selectedLocationId) ??
    defaultReferenceLocation;

  const detailsExperience = experiences.find(
    (experience) => experience.id === detailsExperienceId,
  );

  const filteredExperiences = experiences.filter((experience) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(experience.category);

    const eventDate = experience.startsAt
      ? formatDateForInput(new Date(experience.startsAt))
      : null;

    const matchesDate =
      selectedDateRange === null ||
      experience.kind === "place" ||
      (eventDate !== null &&
        eventDate >= selectedDateRange.start &&
        eventDate <= selectedDateRange.end);

    const matchesRadius =
      selectedRadiusKm === null ||
      calculateDistanceKm(
        selectedLocation.coordinates,
        experience.coordinates,
      ) <= selectedRadiusKm;

    return matchesCategory && matchesDate && matchesRadius;
  });

  if (
    selectedExperienceId !== null &&
    !filteredExperiences.some(
      (experience) => experience.id === selectedExperienceId,
    )
  ) {
    setSelectedExperienceId(null);
  }

  function toggleCategory(category: string) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  }

  function clearFilters() {
    setSelectedCategories([]);
    setSelectedDateRange(null);
    setSelectedRadiusKm(null);
  }

  const activeFilterCount =
    selectedCategories.length +
    (selectedDateRange !== null ? 1 : 0) +
    (selectedRadiusKm !== null ? 1 : 0);

  function openDetails(id: string) {
    const activeElement = document.activeElement;

    returnFocusRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;

    setDetailsExperienceId(id);
  }

  useEffect(() => {
    if (detailsExperienceId === null) {
      const target = returnFocusRef.current;

      target?.focus({ preventScroll: true });

      if (target?.id === "experience-map") {
        target.scrollIntoView({ block: "start" });
      }
      returnFocusRef.current = null;
    }
  }, [detailsExperienceId]);

  function showExperienceOnMap(id: string) {
    returnFocusRef.current = document.getElementById("experience-map");

    setSelectedExperienceId(id);
    setMapFocusRequest((current) => current + 1);
    setDetailsExperienceId(null);
  }

  return (
    <div className="flex h-dvh flex-col bg-vento-bg">
      <AppHeader location={selectedLocation.label} />

      <main
        hidden={detailsExperience !== undefined}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4"
      >
        <h1 className="sr-only">Descobre experiências à tua volta.</h1>

        <section aria-labelledby="filters-title" className="mt-0">
          <h2 id="filters-title" className="sr-only">
            Filtrar experiências
          </h2>

          <details>
            <summary className="min-h-11 cursor-pointer rounded-xl bg-vento-surface px-4 py-3 text-sm font-semibold text-vento-text focus-visible:outline-2 focus-visible:outline-vento-yellow">
              Ajustar filtros
              <span className="ml-2 text-vento-yellow">
                ({activeFilterCount}{" "}
                {activeFilterCount === 1 ? "ativo" : "ativos"})
              </span>
            </summary>

            <div className="pt-4">
              <div className="mb-4">
                <LocationSelector
                  locations={referenceLocations}
                  value={selectedLocationId}
                  onValueChange={setSelectedLocationId}
                />
              </div>

              <div className="mb-4">
                <InterestFilter
                  selectedCategories={selectedCategories}
                  onToggleCategory={toggleCategory}
                  onClear={() => setSelectedCategories([])}
                />
              </div>

              <DateFilter
                value={selectedDateRange}
                onValueChange={setSelectedDateRange}
              />

              <div className="mb-4">
                <RadiusFilter
                  value={selectedRadiusKm}
                  onValueChange={setSelectedRadiusKm}
                />
              </div>

              <button
                type="button"
                onClick={clearFilters}
                disabled={
                  selectedCategories.length === 0 &&
                  selectedDateRange === null &&
                  selectedRadiusKm === null
                }
                className="min-h-11 rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
              >
                Limpar todos os filtros
              </button>
            </div>
          </details>
        </section>

        <div className="mt-3 flex min-h-0 flex-1 flex-col">
          <ExperienceMap
            referenceCoordinates={selectedLocation.coordinates}
            experiences={filteredExperiences}
            radiusKm={selectedRadiusKm}
            onSelectExperience={setSelectedExperienceId}
            selectedExperienceId={selectedExperienceId}
            mapFocusRequest={mapFocusRequest}
          />

          <div className="relative z-10 -mt-4 max-h-[40dvh] shrink-0 overflow-y-auto">
            <ResultsPanel
              experiences={filteredExperiences}
              referenceCoordinates={selectedLocation.coordinates}
              selectedExperienceId={selectedExperienceId}
              onSelectExperience={setSelectedExperienceId}
              onOpenDetails={openDetails}
            />
          </div>
        </div>
      </main>
      {detailsExperience && (
        <main className="min-h-0 flex-1 overflow-y-auto">
          <ExperienceDetails
            experience={detailsExperience}
            distanceKm={calculateDistanceKm(
              selectedLocation.coordinates,
              detailsExperience.coordinates,
            )}
            referenceLabel={selectedLocation.label}
            onShowOnMap={showExperienceOnMap}
            onBack={() => setDetailsExperienceId(null)}
          />
        </main>
      )}
    </div>
  );
}

export default App;
