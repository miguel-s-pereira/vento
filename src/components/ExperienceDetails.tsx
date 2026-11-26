import { useEffect, useRef } from "react";

import type { Experience } from "../types/experience";

import { categories } from "../data/categories";

import { formatExperienceDate, formatExperienceDates } from "../utils/date";
import { formatDistance } from "../utils/distance";

import CalendarTodayIcon from "./icons/CalendarTodayIcon";
import NearMeIcon from "./icons/NearMeIcon";
import GraphicEqIcon from "./icons/GraphicEqIcon";
import MapIcon from "./icons/MapIcon";
import AccountBalanceIcon from "./icons/AccountBalanceIcon";
import InfoIcon from "./icons/InfoIcon";
import LocationMapPreview from "./LocationMapPreview";
import DetailsActionBar from "./DetailsActionBar";

type ExperienceDetailsProps = {
  experience: Experience;
  distanceKm?: number;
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

  const { category, startsAt } = experience;

  const findCategory = categories.find(
    (category) => category.category === experience.category,
  );

  const formattedDistance =
    distanceKm !== undefined ? formatDistance(distanceKm) : null;

  const formattedDates = formatExperienceDates(experience.dates ?? []);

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
        className={`px-4 pb-24 relative z-10 ${experience.image ? "-mt-3" : "pt-4"}`}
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
              {formattedDates === "" ? (
                formattedStart ? (
                  <time
                    className="text-[#fff4dd] font-medium"
                    dateTime={startsAt}
                  >
                    {formattedStart}
                  </time>
                ) : (
                  "Data e horário por definir"
                )
              ) : (
                <>
                  {formattedDates}{" "}
                  {experience.timeLabel && (
                    <span className="text-[11px] font-normal text-[#d0c6ae]">
                      · {experience.timeLabel}
                    </span>
                  )}
                </>
              )}
            </p>
          )}

          {formattedDistance && (
            <p className="bg-vento-surface rounded-full px-3 py-1.5 text-xs font-semibold leading-[16px] tracking-[0.03em] inline-flex items-center gap-1.5">
              <NearMeIcon size={16} />A {formattedDistance} da referência
            </p>
          )}
        </div>

        <div className="mt-4 space-y-2 text-sm text-vento-muted">
          <p className="text-xs leading-[16px] tracking-[0.03em]">
            {experience.kind === "event" ? "Acontecimento" : "Local permanente"}
          </p>
        </div>

        {experience.description && (
          <section
            className="mt-6 rounded-xl bg-vento-surface p-4"
            aria-labelledby="description-title"
          >
            <div className="flex justify-between items-center">
              <h2
                id="description-title"
                className="text-base font-semibold leading-[22px] tracking-[-0.01em]"
              >
                Sobre a experiência
              </h2>
              <GraphicEqIcon />
            </div>

            <p className="mt-2 text-sm font-normal text-[#d0c6ae] leading-relaxed">
              {experience.description}
            </p>
          </section>
        )}

        <section
          className="mt-6 rounded-xl bg-vento-surface p-4"
          aria-labelledby="location-title"
        >
          <div className="flex justify-between items-center">
            <h2
              id="location-title"
              className="text-base font-semibold leading-[22px] tracking-[-0.01em]"
            >
              Localização
            </h2>

            {experience.coordinates && (
              <button
                type="button"
                onClick={() => onShowOnMap(experience.id)}
                className="min-h-11 rounded-full bg-vento-elevated px-4 py-2 inline-flex items-center gap-1 text-xs font-semibold text-vento-yellow leading-[16px] tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
              >
                <MapIcon />
                Ver no mapa
              </button>
            )}
          </div>

          <p className="mt-2 text-xs leading-[16px] tracking-[0.01em] text-[#d0c6ae]">
            {experience.location}
          </p>

          {!experience.coordinates ? (
            "Localização por confirmar"
          ) : (
            <LocationMapPreview
              coordinates={experience.coordinates}
              category={experience.category}
              onOpenMap={() => onShowOnMap(experience.id)}
            />
          )}

          <div className="space-y-1 mt-2">
            <p className="text-xs leading-[16px] text-vento-muted">
              Referência: {referenceLabel}
            </p>
          </div>
        </section>

        <section
          className="mt-6 rounded-xl bg-[#1b1b1f] p-4"
          aria-labelledby="source-title"
        >
          <div className="flex items-center gap-2">
            <AccountBalanceIcon />
            <h2
              id="source-title"
              className="text-xs font-semibold leading-[16px] tracking-[0.03em]"
            >
              Fonte dos dados
            </h2>
          </div>

          {experience.sourceUrl ? (
            <a
              href={experience.sourceUrl}
              className="mt-4 inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-vento-yellow underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-vento-yellow"
            >
              Consultar evento na Lagenda
            </a>
          ) : (
            <div className="flex items-start gap-2 mt-2 border-t border-[#4d4634]/30 pt-1">
              <InfoIcon size={16} />
              <p className="text-xs leading-[16px] tracking-[0.01em] italic text-[#d0c6ae]/80">
                Ligação ao evento não disponível.
              </p>
            </div>
          )}
        </section>
      </div>
      <DetailsActionBar sourceUrl={experience.sourceUrl} />
    </article>
  );
}

export default ExperienceDetails;
