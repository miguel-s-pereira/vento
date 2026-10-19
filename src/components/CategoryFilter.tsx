type CategoryFilterProps = {
  value: string;
  onValueChange: (value: string) => void;
};

function CategoryFilter({ value, onValueChange }: CategoryFilterProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-vento-text">
      Interesse
      <select
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        <option value="">Todos os interesses</option>
        <option value="Música">Música</option>
        <option value="Arte">Arte</option>
        <option value="Cultura">Cultura</option>
      </select>
    </label>
  );
}

export default CategoryFilter;