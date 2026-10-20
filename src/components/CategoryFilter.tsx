type CategoryFilterProps = {
  value: string;
  onValueChange: (value: string) => void;
};

const categories = ["Música", "Arte", "Cultura", "Desporto"];

function CategoryFilter({ value, onValueChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
      <label className="flex w-full flex-col gap-2 text-sm text-vento-text sm:flex-1">
        Interesse
        <select
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-vento-yellow"
        >
          <option value="">Todos os interesses</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        onClick={() => onValueChange("")}
        disabled={value === ""}
        className="min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm text-vento-text focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50 shrink-0"
      >
        Limpar interesse
      </button>
    </div>
  );
}

export default CategoryFilter;
