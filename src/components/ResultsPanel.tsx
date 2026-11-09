import { useState } from "react";

import ExperienceCard from "./ExperienceCard";
import ExperiencePreview from "./ExperiencePreview";

import type { Experience } from "../types/experience";
import type { Coordinates } from "../types/location";

import { calculateDistanceKm } from "../utils/distance";
import DoubleArrowUpIcon from "./icons/DoubleArrowUpIcon";

type ResultsPanelProps = {
  city: string;
  experiences: Experience[];
  referenceCoordinates: Coordinates;
  selectedExperienceId: string | null;
  onSelectExperience: (id: string) => void;
  onOpenDetails: (id: string) => void;
};

function ResultsPanel({
  city,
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
      className="rounded-t-3xl rounded-b-2xl bg-vento-surface pt-2 px-4 pb-6"
      id="experience-results"
      tabIndex={-1}
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#464950]"
      />
      <div className="flex items-center justify-between gap-2">
        <div
          role="status"
          aria-atomic="true"
          className="flex items-center gap-1 min-w-0"
        >
          <span
            className="inline-block w-2 h-2 bg-vento-yellow rounded-full shrink-0"
            aria-hidden="true"
          />
          <h2
            id="results-title"
            className="text-base font-semibold leading-[22px] tracking-[-0.01em] text-[#fff4dd] truncate"
          >
            {experiences.length > 1
              ? `${experiences.length} experiências perto de ti`
              : experiences.length === 1
                ? `${experiences.length} experiência perto de ti`
                : "Não há experiências perto de ti"}
          </h2>
        </div>

        <p className="shrink-0 rounded-full bg-[#292a2d] px-2 py-0.5 text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#d0c6ae]">
          {city}
        </p>
      </div>

      {experiences.length === 0 && (
        <p className="mt-4 text-sm text-vento-muted">
          Não há experiências que correspondam aos filtros selecionados.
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
          className="mt-3 flex min-h-11 w-full items-center justify-center gap-1.5 text-[11px] rounded-lg px-2 py-2 font-medium leading-[14px] tracking-[0.025em] text-[#d0c6ae]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
        >
          {isExpanded ? (
            "Recolher resultados"
          ) : (
            <>
              <DoubleArrowUpIcon />
              <span>Ver todos os resultados ({experiences.length})</span>
            </>
          )}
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
