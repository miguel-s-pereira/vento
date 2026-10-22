import { useEffect, useRef } from "react";

import type { Experience } from "../types/experience";

type ExperienceDetailsProps = {
  experience: Experience;
  onBack: () => void;
};

function ExperienceDetails({ experience, onBack }: ExperienceDetailsProps) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, [experience.id]);

  return (
    <article className="p-4 text-vento-text">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        Voltar à exploração
      </button>

      <p className="text-sm font-medium text-vento-yellow">
        {experience.category}
      </p>

      <h1
        ref={titleRef}
        tabIndex={-1}
        className="mt-2 text-2xl font-bold leading-tight"
      >
        {experience.title}
      </h1>

      <p className="mt-3 text-sm text-vento-muted">
        Experiência fictícia de demonstração.
      </p>

      <p className="mt-6 leading-relaxed">{experience.description}</p>
    </article>
  );
}

export default ExperienceDetails;
