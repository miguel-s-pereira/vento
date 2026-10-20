import type { Experience } from "../types/experience";

type ExperienceCardProps = {
  experience: Experience;
};

function ExperienceCard({ experience }: ExperienceCardProps) {
  const { title, category, location, kind, description } = experience;
  return (
    <article className="rounded-xl bg-vento-elevated p-4">
      <p className="text-sm font-medium text-vento-yellow">{category}</p>

      <p className="mt-1 text-sm text-vento-muted">
        {kind === "event" ? "Acontecimento" : "Local permanente"}
      </p>

      <h3 className="mt-2 text-base font-semibold text-vento-text">{title}</h3>

      <p className="mt-2 text-sm text-vento-muted">{location}</p>

      {kind === "event" && (
        <p className="mt-1 text-sm text-vento-muted">
          Data e horário por definir
        </p>
      )}
      <details className="mt-4">
        <summary className="min-h-11 cursor-pointer rounded-lg py-3 text-sm font-medium text-vento-yellow focus-visible:outline-2 focus-visible:outline-vento-yellow">
          Sobre esta experiência
        </summary>

        <p className="mt-2 text-sm leading-relaxed text-vento-text">
          {description}
        </p>
      </details>
    </article>
  );
}

export default ExperienceCard;
