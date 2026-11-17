import { useEffect, useRef } from "react";

import type { Experience } from "../types/experience";

import { categories } from "../data/categories";

import { formatExperienceDate } from "../utils/date";
import { formatDistance } from "../utils/distance";

import CalendarTodayIcon from "./icons/CalendarTodayIcon";
import NearMeIcon from "./icons/NearMeIcon";

type ExperienceDetailsProps = {
  experience: Experience;
  distanceKm: number;
  referenceLabel: string;
  onShowOnMap: (id: string) => void;
};

function ExperienceDetails({
  experience,
  distanceKm,
  referenceLabel,
  onShowOnMap,
}: ExperienceDetailsProps) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, [experience.id]);

  const formattedStart = experience.startsAt
    ? formatExperienceDate(experience.startsAt)
    : null;

  const { category } = experience;

  const findCategory = categories.find(
    (category) => category.category === experience.category,
  );

  const formattedDistance = formatDistance(distanceKm);

  return (
    <article className="text-vento-text">
      {experience.image && (
        <div className="relative w-full h-72 sm:h-80 overflow-hidden bg-[#0d0e11]">
          <img
            src={experience.image.src}
            alt={experience.image.alt}
            width={640}
            height={400}
            className="w-full h-full object-cover"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-vento-bg/100 via-vento-bg/40 to-vento-bg/0"
          />

          <p className="absolute left-4 top-4 rounded-full flex items-center gap-1 leading-[16px] tracking-[0.03em] bg-[#343538]/90 px-3 py-1 text-xs font-semibold text-[#fff4dd] backdrop-blur-md shadow-md">
            {findCategory?.symbol && (
              <span
                className="font-icons text-[14px] font-normal tracking-normal leading-none"
                aria-hidden="true"
              >
                {findCategory.symbol}
              </span>
            )}
            {category}
          </p>
        </div>
      )}

      <div
        className={`px-4 pb-4 relative z-10 ${experience.image ? "-mt-3" : "pt-4"}`}
      >
        {!experience.image && (
          <p className="inline-flex rounded-full bg-vento-yellow/10 px-3 py-1 text-sm font-medium text-vento-yellow">
            {experience.category}
          </p>
        )}

        <h1
          ref={titleRef}
          tabIndex={-1}
          className={`text-[28px] font-bold leading-[34px] tracking-[-0.025em] ${
            !experience.image ? "mt-2" : ""
          }`}
        >
          {experience.title}
        </h1>

        <div className="flex flex-wrap items-center gap-1 mt-2">
          {experience.kind === "event" && (
            <p className="bg-vento-surface rounded-full px-3 py-1.5 text-xs font-semibold leading-[16px] tracking-[0.03em] inline-flex items-center gap-1.5">
              <CalendarTodayIcon />
              {formattedStart ? (
                <time dateTime={experience.startsAt}>{formattedStart}</time>
              ) : (
                "Data e horário por definir"
              )}
            </p>
          )}

          <p className="bg-vento-surface rounded-full px-3 py-1.5 text-xs font-semibold leading-[16px] tracking-[0.03em] inline-flex items-center gap-1.5">
            <NearMeIcon size={16} />A {formattedDistance} da referência
          </p>
        </div>

        <p className="mt-3 text-sm text-vento-muted">
          Experiência fictícia de demonstração.
        </p>

        <div className="mt-4 space-y-2 text-sm text-vento-muted">
          <p className="text-xs leading-[16px] tracking-[0.03em]">
            {experience.kind === "event" ? "Acontecimento" : "Local permanente"}
          </p>

          <p>{experience.location}</p>

          <div className="space-y-1">
            <p className="text-xs">Referência: {referenceLabel}</p>
          </div>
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
      </div>
    </article>
  );
}

export default ExperienceDetails;
