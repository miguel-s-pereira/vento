type InterestFilterProps = {
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  onClear: () => void;
};

const categories = ["Música", "Arte", "Cultura", "Desporto"];

function InterestFilter({
  selectedCategories,
  onToggleCategory,
  onClear,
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
            className="flex min-h-11 items-center gap-2 rounded-xl bg-vento-surface p-3 text-sm text-vento-text has-checked:bg-vento-yellow has-checked:text-vento-bg focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-vento-yellow"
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
      <button
        type="button"
        onClick={onClear}
        disabled={selectedCategories.length === 0}
        className="mt-3 min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm text-vento-text focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50"
      >
        Limpar interesses
      </button>
    </fieldset>
  );
}

export default InterestFilter;
