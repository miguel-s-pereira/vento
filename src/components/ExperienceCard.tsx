import type { Experience } from "../types/experience";

type ExperienceCardProps = {
  experience: Experience;
  distanceKm: number;
};

function ExperienceCard({ experience, distanceKm }: ExperienceCardProps) {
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
      <p className="inline-flex rounded-full bg-vento-yellow/10 px-3 py-1 text-sm font-medium text-vento-yellow">
        {category}
      </p>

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
        km em linha reta do ponto de demonstração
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
