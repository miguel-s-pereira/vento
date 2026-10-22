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
    <article className="flex flex-wrap items-center gap-3 rounded-2xl bg-vento-elevated p-3">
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
        <p className="text-xs font-medium text-vento-yellow">
          {experience.category}
        </p>

        <h3 className="mt-1 text-base font-semibold leading-snug text-vento-text">
          {experience.title}
        </h3>

        <p className="mt-1 text-xs text-vento-muted">
          Cerca de{" "}
          {distanceKm.toLocaleString("pt-PT", {
            maximumFractionDigits: 1,
          })}{" "}
          km em linha reta
        </p>
      </div>

      <button
        type="button"
        onClick={() => onOpenDetails(experience.id)}
        aria-label={`Ver detalhes de ${experience.title}`}
        className="flex min-h-11 w-full items-center justify-center rounded-full bg-vento-surface px-3 text-sm font-medium text-vento-yellow focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        <span>Ver detalhes</span>
      </button>
    </article>
  );
}

export default ExperiencePreview;
