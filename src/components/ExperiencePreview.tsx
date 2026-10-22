import type { Experience } from "../types/experience";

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
  return (
    <article className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#292a2d] p-3">
      {experience.image && (
        <img
          src={experience.image.src}
          alt={experience.image.alt}
          width={64}
          height={64}
          loading="lazy"
          className="size-16 shrink-0 rounded-xl object-cover"
        />
      )}

      <div className="min-w-0 flex-1">
        <p className="w-fit rounded-full bg-vento-yellow/15 px-2 py-0.5 text-xs font-medium text-vento-yellow">
          {experience.category}
        </p>

        <h3 className="mt-1 text-base font-semibold leading-snug text-vento-text">
          <button
            type="button"
            onClick={() => onOpenDetails(experience.id)}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
          >
            <span>{experience.title}</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-xl text-vento-yellow"
            >
              →
            </span>
            <span className="sr-only"> - Ver detalhes</span>
          </button>
        </h3>

        <p className="mt-1 text-xs text-vento-muted">
          Cerca de{" "}
          {distanceKm.toLocaleString("pt-PT", {
            maximumFractionDigits: 1,
          })}{" "}
          km em linha reta
        </p>
      </div>
    </article>
  );
}

export default ExperiencePreview;
