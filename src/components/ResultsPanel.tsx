import { useState } from "react";

import ExperienceCard from "./ExperienceCard";
import ExperiencePreview from "./ExperiencePreview";

import type { Experience } from "../types/experience";
import type { Coordinates } from "../types/location";

import { calculateDistanceKm } from "../utils/distance";

type ResultsPanelProps = {
  experiences: Experience[];
  referenceCoordinates: Coordinates;
  selectedExperienceId: string | null;
  onSelectExperience: (id: string) => void;
  onOpenDetails: (id: string) => void;
};

function ResultsPanel({
  experiences,
  referenceCoordinates,
  selectedExperienceId,
  onSelectExperience,
  onOpenDetails,
}: ResultsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const previewExperience =
    experiences.find((experience) => experience.id === selectedExperienceId) ??
    experiences[0];

  return (
    <section
      aria-labelledby="results-title"
      className="rounded-t-3xl rounded-b-2xl bg-vento-surface p-4"
      id="experience-results"
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-4 h-1 w-9 rounded-full bg-vento-muted/40"
      />
      <div className="flex items-center justify-between gap-3">
        <h2
          id="results-title"
          className="text-base font-semibold text-vento-text"
        >
          Experiências
        </h2>

        <p
          role="status"
          aria-atomic="true"
          className="shrink-0 rounded-full bg-vento-yellow/10 px-3 py-1 text-xs font-semibold text-vento-yellow"
        >
          {experiences.length}{" "}
          {experiences.length === 1 ? "resultado" : "resultados"}
        </p>
      </div>

      <p className="mt-2 text-sm text-vento-muted">
        Dados fictícios para demonstração.
      </p>

      {experiences.length === 0 && (
        <p className="mt-4 text-sm text-vento-muted">
          Não há experiências para apresentar.
        </p>
      )}

      {!isExpanded && previewExperience && (
        <div className="mt-4">
          <ExperiencePreview
            experience={previewExperience}
            distanceKm={calculateDistanceKm(
              referenceCoordinates,
              previewExperience.coordinates,
            )}
            onOpenDetails={onOpenDetails}
          />
        </div>
      )}

      <div id="expanded-results" hidden={!isExpanded}>
        <ul className="mt-4 flex flex-col gap-4">
          {experiences.map((experience) => (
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
                distanceKm={calculateDistanceKm(
                  referenceCoordinates,
                  experience.coordinates,
                )}
                onSelect={onSelectExperience}
                onOpenDetails={onOpenDetails}
              />
            </li>
          ))}
        </ul>
      </div>

      {experiences.length > 0 && (
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="expanded-results"
          onClick={() => setIsExpanded((current) => !current)}
          className="mt-3 flex min-h-11 w-full items-center justify-center rounded-lg px-2 py-2 text-sm font-medium text-vento-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
        >
          {isExpanded ? "Recolher resultados" : "Ver todos os resultados"}
        </button>
      )}

      {isExpanded && (
        <a
          href="#experience-map"
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
        >
          Voltar ao mapa
        </a>
      )}
    </section>
  );
}

export default ResultsPanel;
