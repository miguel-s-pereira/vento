import type { Experience } from "../types/experience";

type ExperienceCardProps = {
  experience: Experience;
  distanceKm: number;
  onSelect: (id: string) => void;
  onOpenDetails: (id: string) => void;
};

function ExperienceCard({
  experience,
  distanceKm,
  onSelect,
  onOpenDetails,
}: ExperienceCardProps) {
  const { title, category, location, kind, description, sourceUrl, startsAt } =
    experience;

  const formattedStart = startsAt
    ? new Intl.DateTimeFormat("pt-PT", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Europe/Lisbon",
      }).format(new Date(startsAt))
    : null;

  return (
    <article className="rounded-xl bg-vento-elevated p-4">
      {experience.image ? (
        <div className="relative mb-3">
          <img
            src={experience.image.src}
            alt={experience.image.alt}
            width={640}
            height={400}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-xl object-cover"
          />

          <p className="absolute left-2 top-2 rounded-full bg-vento-bg/90 px-3 py-1 text-xs font-medium text-vento-yellow">
            {category}
          </p>
        </div>
      ) : (
        <p className="inline-flex rounded-full bg-vento-yellow/10 px-3 py-1 text-sm font-medium text-vento-yellow">
          {category}
        </p>
      )}

      <h3 className="mt-2 text-lg font-semibold leading-snug text-vento-text">
        {title}
      </h3>

      <p className="mt-1 text-sm text-vento-muted">
        {kind === "event" ? "Acontecimento" : "Local permanente"}
      </p>

      <p className="mt-2 text-sm text-vento-muted">{location}</p>

      <p className="mt-1 text-sm text-vento-muted">
        Cerca de{" "}
        {distanceKm.toLocaleString("pt-PT", {
          maximumFractionDigits: 1,
        })}{" "}
        km em linha reta da referência
      </p>

      {kind === "event" && (
        <p className="mt-1 text-sm text-vento-muted">
          {formattedStart ? (
            <time dateTime={startsAt}>{formattedStart}</time>
          ) : (
            "Data e horário por definir"
          )}
        </p>
      )}

      <button
        type="button"
        onClick={() => onSelect(experience.id)}
        className="mt-4 min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm font-medium text-vento-yellow focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        Selecionar experiência
      </button>

      <button
        type="button"
        onClick={() => onOpenDetails(experience.id)}
        className="mt-3 flex min-h-11 w-full items-center justify-center rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
      >
        Ver detalhes
      </button>

      <details className="mt-4 border-t border-vento-muted/20 pt-2">
        <summary className="min-h-11 cursor-pointer rounded-lg py-3 text-sm font-medium text-vento-yellow focus-visible:outline-2 focus-visible:outline-vento-yellow">
          Sobre esta experiência
        </summary>

        <p className="mt-2 text-sm leading-relaxed text-vento-text">
          {description}
        </p>

        {sourceUrl ? (
          <a
            href={sourceUrl}
            className="mt-3 inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-vento-yellow underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-vento-yellow"
          >
            Consultar fonte original
          </a>
        ) : (
          <p className="mt-3 text-sm text-vento-muted">
            Exemplo fictício, sem fonte original.
          </p>
        )}
      </details>
    </article>
  );
}

export default ExperienceCard;
