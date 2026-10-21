import type { Experience } from "../types/experience";

type ExperiencePreviewProps = {
  experience: Experience;
  distanceKm: number;
  onSelect: (id: string) => void;
};

function ExperiencePreview({
  experience,
  distanceKm,
  onSelect,
}: ExperiencePreviewProps) {
  return (
    <article className="flex items-center gap-3 rounded-2xl bg-vento-elevated p-3">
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
        onClick={() => onSelect(experience.id)}
        aria-label={`Selecionar ${experience.title}`}
        className="min-h-11 shrink-0 rounded-full bg-vento-surface px-3 text-sm font-medium text-vento-yellow focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        Selecionar
      </button>
    </article>
  );
}

export default ExperiencePreview;