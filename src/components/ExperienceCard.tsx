import type { Experience } from "../types/experience";

import { formatExperienceDate, formatExperienceDates } from "../utils/date";
import { formatDistance } from "../utils/distance";

import { categories } from "../data/categories";
import DirectionsWalkIcon from "./icons/DirectionsWalkIcon";
import ScheduleIcon from "./icons/ScheduleIcon";
import NearMeIcon from "./icons/NearMeIcon";
import BookmarkIcon from "./icons/BookmarkIcon";

type ExperienceCardProps = {
  experience: Experience;
  distanceKm?: number;
  onSelect: (id: string) => void;
  onOpenDetails: (id: string) => void;
};

function ExperienceCard({
  experience,
  distanceKm,
  onSelect,
  onOpenDetails,
}: ExperienceCardProps) {
  const { title, category, location, kind, startsAt } = experience;

  const formattedStart = startsAt ? formatExperienceDate(startsAt) : null;

  const findCategory = categories.find(
    (category) => category.category === experience.category,
  );

  const formattedDistance =
    distanceKm !== undefined ? formatDistance(distanceKm) : null;

  const formattedDates = formatExperienceDates(experience.dates ?? []);

  return (
    <article className="relative rounded-2xl bg-vento-surface p-2 shadow-md group hover:bg-[#292a2d] transition-colors duration-300">
      {experience.image ? (
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
          <img
            src={experience.image.src}
            alt={experience.image.alt}
            width={640}
            height={400}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-[#0d0e11]/90 via-[#0d0e11]/20 to-[#0d0e11]/0"
          />

          <p className="absolute left-2.5 top-2.5 rounded-full flex items-center gap-1 bg-[#0d0e11]/80 px-2 py-0.5 text-[11px] font-semibold text-[#fff4dd] backdrop-blur-md shadow-xs">
            {findCategory?.symbol && (
              <span
                className="font-icons text-[13px] text-[#ffd447] font-normal tracking-normal leading-none"
                aria-hidden="true"
              >
                {findCategory.symbol}
              </span>
            )}
            {category}
          </p>

          <div
            aria-hidden="true"
            className="top-2.5 right-2.5 absolute z-20 size-8 bg-vento-bg/70 rounded-full backdrop-blur-md flex justify-center items-center text-vento-yellow pointer-events-none"
          >
            <BookmarkIcon size={17} />
          </div>

          <p className="absolute bottom-2 left-2.5 right-2.5 rounded-full flex items-center gap-1 font-medium leading-[14px] tracking-[0.04em] bg-vento-bg/80 px-1 py-0.5 text-[11px] text-[#fff4dd] backdrop-blur-sm">
            {formattedDistance === null ? (
              "Localização por confirmar"
            ) : (
              <>
                <span className="shrink-0">
                  <DirectionsWalkIcon />
                </span>{" "}
                <span className="text-[#fff4dd] shrink-0">
                  {formattedDistance}
                </span>{" "}
                <span className="shrink-0 text-[#c4c6cf]">•</span>{" "}
              </>
            )}
            <span className="min-w-0 truncate text-[#c4c6cf]">{location}</span>
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[#292a2d] px-2 py-0.5 text-[11px] font-semibold text-[#fff4dd] shrink-0">
            {findCategory?.symbol && (
              <span
                className="font-icons text-[13px] text-[#ffd447] font-normal tracking-normal leading-none"
                aria-hidden="true"
              >
                {findCategory.symbol}
              </span>
            )}
            {category}
          </div>

          <div className="flex items-center gap-1 min-w-0 text-[11px] font-medium leading-[14px] tracking-[0.04em]">
            {formattedDistance === null ? (
              "Localização por confirmar"
            ) : (
              <>
                <NearMeIcon size={13} />
                <span className="text-[#fff4dd] shrink-0">
                  {formattedDistance}
                </span>{" "}
                <span className="shrink-0 text-[#c4c6cf]">•</span>{" "}
              </>
            )}
            <span className="min-w-0 truncate text-[#c4c6cf]">{location}</span>
          </div>
        </div>
      )}

      <div className="flex items-start justify-between gap-2 mt-2">
        <h3 className="min-w-0 flex-1 text-base font-semibold text-[#fff4dd] tracking-[-0.025em] leading-snug truncate group-hover:text-vento-yellow transition-colors">
          {title}
        </h3>
        {!experience.image && (
          <div
            aria-hidden="true"
            className="size-8 shrink-0 bg-[#292a2d] text-[#d0c6ae] rounded-full backdrop-blur-md flex justify-center items-center pointer-events-none"
          >
            <BookmarkIcon size={17} />
          </div>
        )}
      </div>

      {kind === "event" && (
        <div className="flex items-center text-xs leading-[16px] tracking-[0.01em] gap-1 mt-1">
          <ScheduleIcon />
          <p className="text-vento-muted">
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
        </div>
      )}

      <p className="mt-1 text-xs leading-[16px] tracking-[0.01em] text-[#c4c6cf]">
        {kind === "event" ? "Acontecimento" : "Local permanente"}
      </p>

      {experience.coordinates && (
        <button
          type="button"
          onClick={() => onSelect(experience.id)}
          className="absolute inset-0 min-h-11 rounded-2xl bg-transparent text-sm font-medium text-vento-yellow focus-visible:outline-2 focus-visible:outline-vento-yellow"
        >
          <span className="sr-only">Selecionar {title} no mapa</span>
        </button>
      )}

      <button
        type="button"
        onClick={() => onOpenDetails(experience.id)}
        className="relative z-10 mt-3 flex min-h-11 w-full items-center justify-center rounded-xl bg-[#343538]/50 px-4 py-2 text-xs font-semibold leading-[16px] text-[#fff4dd] hover:bg-[#343538] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
      >
        Ver detalhes
      </button>
    </article>
  );
}

export default ExperienceCard;
