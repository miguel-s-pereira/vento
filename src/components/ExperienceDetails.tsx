import { useEffect, useRef } from "react";

import type { Experience } from "../types/experience";

import { formatExperienceDate } from "../utils/date";

type ExperienceDetailsProps = {
  experience: Experience;
  distanceKm: number;
  referenceLabel: string;
  onShowOnMap: (id: string) => void;
  onBack: () => void;
};

function ExperienceDetails({
  experience,
  distanceKm,
  referenceLabel,
  onShowOnMap,
  onBack,
}: ExperienceDetailsProps) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, [experience.id]);

  const formattedStart = experience.startsAt
    ? formatExperienceDate(experience.startsAt)
    : null;

  return (
    <article className="p-4 text-vento-text">
      <button
        type="button"
        onClick={onBack}
        className="block mb-6 min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        Voltar à exploração
      </button>

      {experience.image && (
        <img
          src={experience.image.src}
          alt={experience.image.alt}
          width={640}
          height={400}
          className="mb-4 aspect-[16/10] w-full rounded-2xl object-cover"
        />
      )}

      <p className="inline-flex rounded-full bg-vento-yellow/10 px-3 py-1 text-sm font-medium text-vento-yellow">
        {experience.category}
      </p>

      <h1
        ref={titleRef}
        tabIndex={-1}
        className="mt-2 text-2xl font-bold leading-tight"
      >
        {experience.title}
      </h1>

      <p className="mt-3 text-sm text-vento-muted">
        Experiência fictícia de demonstração.
      </p>

      <div className="mt-4 space-y-2 text-sm text-vento-muted">
        <p>
          {experience.kind === "event" ? "Acontecimento" : "Local permanente"}
        </p>
        <p>{experience.location}</p>

        <div className="space-y-1">
          <p>
            Cerca de{" "}
            {distanceKm.toLocaleString("pt-PT", {
              maximumFractionDigits: 1,
            })}{" "}
            km em linha reta da referência
          </p>

          <p className="text-xs">Referência: {referenceLabel}</p>
        </div>

        {experience.kind === "event" && (
          <p>
            {formattedStart ? (
              <time dateTime={experience.startsAt}>{formattedStart}</time>
            ) : (
              "Data e horário por definir"
            )}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onShowOnMap(experience.id)}
        className="mt-4 min-h-11 rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
      >
        Ver no mapa
      </button>

      <section
        className="mt-6 rounded-2xl bg-vento-surface p-4"
        aria-labelledby="description-title"
      >
        <h2 id="description-title" className="text-lg font-semibold">
          Sobre esta experiência
        </h2>

        <p className="mt-2 leading-relaxed">{experience.description}</p>

        {experience.sourceUrl ? (
          <a
            href={experience.sourceUrl}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-vento-yellow underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-vento-yellow"
          >
            Consultar fonte original
          </a>
        ) : (
          <p className="mt-4 border-t border-vento-muted/20 pt-4 text-sm text-vento-muted">
            Exemplo fictício, sem fonte original.
          </p>
        )}
      </section>
    </article>
  );
}

export default ExperienceDetails;
