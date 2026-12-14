import { useEffect, useRef, useState } from "react";

import AppHeader from "./components/AppHeader";
import DetailsHeader from "./components/DetailsHeader";
import ExperienceMap from "./components/ExperienceMap";
import ResultsPanel from "./components/ResultsPanel";
import ExperienceDetails from "./components/ExperienceDetails";
import FiltersPanel from "./components/FiltersPanel";

import {
  defaultReferenceLocation,
  referenceLocations,
} from "./data/referenceLocations";

import type { DateRange } from "./types/dateFilter";
import type { EventsResponse } from "./types/eventsResponse";
import type { MapTheme } from "./types/mapTheme";

import { formatDateForInput, matchesDateRange } from "./utils/date";
import { calculateDistanceKm } from "./utils/distance";
import type { Experience } from "./types/experience";

function App() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange | null>(
    null,
  );
  const [selectedRadiusKm, setSelectedRadiusKm] = useState<number | null>(5);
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
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [mapTheme, setMapTheme] = useState<MapTheme>("light");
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

    const fallbackDates = eventDate !== null ? [eventDate] : [];

    const eventDates = experience.dates ?? fallbackDates;

    const matchesDate =
      selectedDateRange === null ||
      experience.kind === "place" ||
      matchesDateRange(eventDates, selectedDateRange);

    const matchesRadius =
      selectedRadiusKm === null ||
      !experience.coordinates ||
      calculateDistanceKm(
        selectedLocation.coordinates,
        experience.coordinates,
      ) <= selectedRadiusKm;

    return matchesCategory && matchesDate && matchesRadius;
  });

  const locatedExperiences = filteredExperiences.filter(
    (experience) => experience.coordinates,
  );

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

  function clearRadiusKm() {
    setSelectedRadiusKm(null);
  }

  function clearDate() {
    setSelectedDateRange(null);
  }

  function resetFilters() {
    setSelectedCategories([]);
    setSelectedDateRange(null);
    setSelectedRadiusKm(5);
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

  function onToggleExpanded() {
    setIsExpanded((current) => !current);
  }

  function toggleMapTheme() {
    setMapTheme((current) => (current === "light" ? "dark" : "light"));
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
    setIsExpanded(false);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadExperiences() {
      setLoadError("");
      setIsLoading(true);
      try {
        const response = await fetch("/api/events", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP! Estado: ${response.status}`);
        }

        const result: EventsResponse = await response.json();

        if (result === null || !Array.isArray(result.convertedSjmFilter)) {
          throw new Error("Formato inesperado da resposta dos eventos");
        }

        if (!Number.isInteger(result.totalEvents) || result.totalEvents < 0) {
          throw new Error("Formato inesperado da resposta dos eventos");
        }

        if (
          !Number.isInteger(result.eventsWithoutCoordinates) ||
          result.eventsWithoutCoordinates < 0
        ) {
          throw new Error("Formato inesperado da resposta dos eventos");
        }

        if (result.eventsWithoutCoordinates > result.totalEvents) {
          throw new Error("Formato inesperado da resposta dos eventos");
        }

        if (controller.signal.aborted) {
          return;
        }

        setExperiences(result.convertedSjmFilter);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        console.log(error);
        setLoadError("Não foi possível carregar as experiências.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    loadExperiences();
    return () => {
      controller.abort();
    };
  }, [retryCount]);

  return (
    <div className="flex h-dvh w-full max-w-md mx-auto flex-col bg-vento-bg font-sans antialiased">
      {detailsExperience ? (
        <DetailsHeader
          city={selectedLocation.city}
          onBack={() => setDetailsExperienceId(null)}
        />
      ) : (
        <AppHeader
          location={`${selectedLocation.city}, ${selectedLocation.country}`}
        />
      )}

      <main
        hidden={detailsExperience !== undefined}
        className="relative flex min-h-0 flex-1 flex-col overflow-y-auto"
      >
        <h1 className="sr-only">Descobre experiências à tua volta.</h1>

        {isFiltersOpen && (
          <FiltersPanel
            locations={referenceLocations}
            selectedLocationId={selectedLocationId}
            selectedCategories={selectedCategories}
            selectedDateRange={selectedDateRange}
            selectedRadiusKm={selectedRadiusKm}
            onLocationChange={setSelectedLocationId}
            onToggleCategory={toggleCategory}
            onDateChange={setSelectedDateRange}
            onRadiusChange={setSelectedRadiusKm}
            onClearFilters={clearFilters}
            onClose={() => setIsFiltersOpen(false)}
            resultCount={filteredExperiences.length}
            onResetFilters={resetFilters}
          />
        )}

        <div
          className={`relative min-h-0 flex flex-1 flex-col ${
            isFiltersOpen ? "blur-sm" : ""
          }`}
        >
          <ExperienceMap
            referenceCoordinates={selectedLocation.coordinates}
            experiences={locatedExperiences}
            radiusKm={selectedRadiusKm}
            onSelectExperience={setSelectedExperienceId}
            selectedExperienceId={selectedExperienceId}
            mapFocusRequest={mapFocusRequest}
            activeFilterCount={activeFilterCount}
            onOpenFilters={() => setIsFiltersOpen(true)}
            isFiltersOpen={isFiltersOpen}
            isExpanded={isExpanded}
            mapTheme={mapTheme}
            onToggleMapTheme={toggleMapTheme}
          />

          <div
            className={`absolute bottom-0 inset-x-0 z-10 flex flex-col overflow-hidden border border-vento-elevated ${
              isExpanded
                ? "max-h-[calc(100dvh-192px)] rounded-t-[28px]"
                : "max-h-[40dvh] rounded-t-3xl"
            }`}
          >
            <ResultsPanel
              city={selectedLocation.city}
              experiences={filteredExperiences}
              referenceCoordinates={selectedLocation.coordinates}
              selectedExperienceId={selectedExperienceId}
              onSelectExperience={setSelectedExperienceId}
              onOpenDetails={openDetails}
              isExpanded={isExpanded}
              onToggleExpanded={onToggleExpanded}
              onClearFilters={clearFilters}
              radiusKm={selectedRadiusKm}
              onClearRadiusKm={clearRadiusKm}
              selectedCategories={selectedCategories}
              onToggleCategory={toggleCategory}
              selectedDateRange={selectedDateRange}
              onClearDate={clearDate}
              onOpenFilters={() => setIsFiltersOpen(true)}
              isLoading={isLoading}
              loadError={loadError}
              onRetry={() => setRetryCount((prev) => prev + 1)}
              onClearSelection={() => setSelectedExperienceId(null)}
            />
          </div>
        </div>
      </main>
      {detailsExperience && (
        <main className="min-h-0 flex-1 overflow-y-auto">
          <ExperienceDetails
            experience={detailsExperience}
            distanceKm={
              detailsExperience.coordinates
                ? calculateDistanceKm(
                    selectedLocation.coordinates,
                    detailsExperience.coordinates,
                  )
                : undefined
            }
            referenceLabel={selectedLocation.label}
            onShowOnMap={showExperienceOnMap}
            mapTheme={mapTheme}
          />
        </main>
      )}
    </div>
  );
}

export default App;
