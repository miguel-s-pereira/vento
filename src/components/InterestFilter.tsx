type InterestFilterProps = {
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
};

const categories = ["Música", "Arte", "Cultura", "Desporto"];

function InterestFilter({
  selectedCategories,
  onToggleCategory,
}: InterestFilterProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-vento-text">
        Áreas de interesse
      </legend>
      <p className="mb-3 text-sm text-vento-muted">
        Seleciona um ou mais interesses. Sem seleção, mostramos todos.
      </p>

      <div className="grid grid-cols-2 gap-3">
        {categories.map((category) => (
          <label
            key={category}
            className="flex min-h-11 items-center gap-2 rounded-xl bg-vento-surface p-3 text-sm text-vento-text"
          >
            <input
              type="checkbox"
              value={category}
              checked={selectedCategories.includes(category)}
              onChange={() => onToggleCategory(category)}
              className="size-4 accent-vento-yellow"
            />
            {category}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default InterestFilter;
