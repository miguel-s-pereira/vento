import { useState } from "react";

import AppHeader from "./components/AppHeader";
import ExperienceMap from "./components/ExperienceMap";
import ResultsPanel from "./components/ResultsPanel";
import DateFilter from "./components/DateFilter";
import InterestFilter from "./components/InterestFilter";
import RadiusFilter from "./components/RadiusFilter";
import LocationSelector from "./components/LocationSelector";

import { experiences } from "./data/experiences";
import {
  defaultReferenceLocation,
  referenceLocations,
} from "./data/referenceLocations";

import { formatDateForInput } from "./utils/date";
import { calculateDistanceKm } from "./utils/distance";

function App() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedRadiusKm, setSelectedRadiusKm] = useState<number | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState(
    defaultReferenceLocation.id,
  );
  const [selectedExperienceId, setSelectedExperienceId] = useState<
    string | null
  >(null);

  const selectedLocation =
    referenceLocations.find((location) => location.id === selectedLocationId) ??
    defaultReferenceLocation;

  const filteredExperiences = experiences.filter((experience) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(experience.category);

    const eventDate = experience.startsAt
      ? formatDateForInput(new Date(experience.startsAt))
      : null;

    const matchesDate =
      selectedDate === "" ||
      experience.kind === "place" ||
      eventDate === selectedDate;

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
    setSelectedDate("");
    setSelectedRadiusKm(null);
  }

  const activeFilterCount =
    selectedCategories.length +
    (selectedDate !== "" ? 1 : 0) +
    (selectedRadiusKm !== null ? 1 : 0);

  return (
    <div className="min-h-screen bg-vento-bg">
      <AppHeader location={selectedLocation.label} />

      <main className="p-4">
        <p className="mb-4 rounded-xl bg-vento-surface px-3 py-2 text-sm text-vento-muted">
          Demonstração - São João da Madeira
        </p>
        <h1 className="text-2xl font-bold text-vento-text">
          Descobre experiências à tua volta.
        </h1>

        <section aria-labelledby="filters-title" className="mt-6">
          <h2
            id="filters-title"
            className="mb-4 text-xl font-semibold text-vento-text"
          >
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
                value={selectedDate}
                onValueChange={setSelectedDate}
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
                  selectedDate === "" &&
                  selectedRadiusKm === null
                }
                className="min-h-11 rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
              >
                Limpar todos os filtros
              </button>
            </div>
          </details>
        </section>

        <div className="mt-6">
          <ExperienceMap
            referenceCoordinates={selectedLocation.coordinates}
            experiences={filteredExperiences}
            radiusKm={selectedRadiusKm}
            onSelectExperience={setSelectedExperienceId}
            selectedExperienceId={selectedExperienceId}
          />
        </div>

        <div className="relative z-10 -mt-4">
          <ResultsPanel
            experiences={filteredExperiences}
            referenceCoordinates={selectedLocation.coordinates}
            selectedExperienceId={selectedExperienceId}
            onSelectExperience={setSelectedExperienceId}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
