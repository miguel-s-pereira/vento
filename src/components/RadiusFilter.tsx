type RadiusFilterProps = {
  value: number | null;
  onValueChange: (value: number | null) => void;
};

function RadiusFilter({ value, onValueChange }: RadiusFilterProps) {
  return (
    <fieldset className="flex flex-col gap-3 rounded-2xl bg-vento-bg p-4 text-sm text-vento-text">
      <legend className="flex flex-wrap items-center justify-between gap-2 w-full">
        <span className="text-base font-semibold">Raio de distância</span>

        <span className="rounded-full bg-vento-yellow/10 px-2 py-1 text-xs font-medium text-vento-yellow">
          {value === null
            ? "Sem limite"
            : `${value.toLocaleString("pt-PT")} km`}
        </span>
      </legend>
      <div className="flex gap-1 overflow-x-auto rounded-xl bg-[#292a2d] p-1">
        {[
          { label: "Sem limite", value: null },
          { label: "500 m", value: 0.5 },
          { label: "2 km", value: 2 },
          { label: "5 km", value: 5 },
          { label: "10 km", value: 10 },
        ].map((option) => (
          <label
            key={option.label}
            className="flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-lg px-3 text-sm font-medium has-checked:bg-vento-yellow has-checked:text-vento-bg focus-within:outline-2 focus-within:outline-vento-yellow"
          >
            <input
              type="radio"
              name="experience-radius"
              checked={value === option.value}
              onChange={() => onValueChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default RadiusFilter;
