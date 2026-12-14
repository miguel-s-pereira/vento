import type { Experience } from "../types/experience";
import ArrowForwardIcon from "./icons/ArrowForwardIcon";

import { formatShortDate } from "../utils/date";

import { formatDistance } from "../utils/distance";

type ExperiencePreviewProps = {
  experience: Experience;
  distanceKm: number;
  onOpenDetails: (id: string) => void;
};

function ExperiencePreview({
  experience,
  distanceKm,
  onOpenDetails,
}: ExperiencePreviewProps) {
  const formattedDistance = formatDistance(distanceKm);

  const nextDate = experience.dates?.[0];

  return (
    <article className="flex items-center gap-4 rounded-2xl bg-[#292a2d] hover:bg-[#343538] p-2 group transition-colors">
      {experience.image && (
        <div className="size-20 shrink-0 rounded-xl overflow-hidden relative">
          <img
            src={experience.image.src}
            alt={experience.image.alt}
            width={80}
            height={80}
            loading="lazy"
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />

          <p className="absolute top-1 left-1 bg-[#0d0e11]/80 rounded-sm backdrop-blur-xs px-1.5 py-0.5 text-[10px] font-semibold text-vento-yellow">
            {formattedDistance}
          </p>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="w-fit rounded-full bg-vento-yellow/15 px-2 py-0.5 text-[11px] font-semibold text-vento-yellow">
            {experience.category}
          </p>
        </div>

        <h3 className="mt-1 text-[15px] font-semibold leading-snug text-vento-text group-hover:text-[#fff4dd] transition-colors">
          {experience.title}
        </h3>

        {(nextDate || experience.timeLabel) && (
          <p className="text-xs leading-4 font-normal text-[#d0c6ae]">
            {nextDate && (
              <time dateTime={nextDate}>{formatShortDate(nextDate)}</time>
            )}
            {nextDate && experience.timeLabel && " · "}
            {experience.timeLabel}
          </p>
        )}

        <p className="text-xs font-normal leading-[16px] tracking-[0.01em] text-[#d0c6ae] mt-0.5">
          {experience.location}
        </p>

        {!experience.image && (
          <p className="mt-1 text-xs text-vento-muted">
            Cerca de {formattedDistance} em linha reta
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onOpenDetails(experience.id)}
        className="flex w-11 h-11 shrink-0 items-center justify-center gap-2 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
      >
        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-full shrink-0 bg-vento-surface text-xl text-[#d0c6ae] flex items-center justify-center group-hover:text-[#fff4dd] transition-colors"
        >
          <ArrowForwardIcon />
        </span>
        <span className="sr-only">Ver detalhes</span>
      </button>
    </article>
  );
}

export default ExperiencePreview;
