import type { Experience } from "../types/experience";

type ExperienceCardProps = {
  experience: Experience;
};

function ExperienceCard({ experience }: ExperienceCardProps) {
  const { title, category, location, kind } = experience;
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
    </article>
  );
}

export default ExperienceCard;
