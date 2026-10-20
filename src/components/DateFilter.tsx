type DateFilterProps = {
  value: string;
  onValueChange: (value: string) => void;
};

function DateFilter({ value, onValueChange }: DateFilterProps) {
  return (
    <div>
      <label className="mb-4 flex flex-col gap-2 text-sm text-vento-text">
        Data dos acontecimentos
        <input
          type="date"
          aria-describedby="date-filter-help"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 scheme-dark focus-visible:outline-2 focus-visible:outline-vento-yellow"
        />
      </label>
      <p id="date-filter-help" className="mb-4 text-sm text-vento-muted">
        A data filtra apenas os acontecimentos. Os locais permanentes continuam
        visíveis, sem confirmação do horário de abertura.
      </p>
      <button
        type="button"
        onClick={() => onValueChange("")}
        disabled={value === ""}
        className="mb-4 min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm text-vento-text focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50"
      >
        Limpar data
      </button>
    </div>
  );
}

export default DateFilter;
