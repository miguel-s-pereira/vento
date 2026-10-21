import ExperienceCard from "./ExperienceCard";

import type { Experience } from "../types/experience";
import type { Coordinates } from "../types/location";

import { calculateDistanceKm } from "../utils/distance";

type ResultsPanelProps = {
  experiences: Experience[];
  referenceCoordinates: Coordinates;
  selectedExperienceId: string | null;
  onSelectExperience: (id: string) => void;
};

function ResultsPanel({
  experiences,
  referenceCoordinates,
  selectedExperienceId,
  onSelectExperience,
}: ResultsPanelProps) {
  return (
    <section
      aria-labelledby="results-title"
      className="rounded-t-3xl rounded-b-2xl bg-vento-surface p-4"
      id="experience-results"
      tabIndex={-1}
    >
      <h2 id="results-title" className="text-xl font-semibold text-vento-text">
        Experiências em destaque
      </h2>

      <p className="mt-1 text-sm text-vento-muted">
        Dados fictícios para demonstração.
      </p>

      <p
        role="status"
        aria-atomic="true"
        className="mt-2 text-sm font-medium text-vento-yellow"
      >
        Total de experiências: {experiences.length}
      </p>

      {experiences.length === 0 && (
        <p className="mt-4 text-sm text-vento-muted">
          Não há experiências para apresentar.
        </p>
      )}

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
            />
          </li>
        ))}
      </ul>
      <a
        href="#experience-map"
        className="mt-4 inline-flex min-h-11 items-center rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
      >
        Voltar ao mapa
      </a>
    </section>
  );
}

export default ResultsPanel;
