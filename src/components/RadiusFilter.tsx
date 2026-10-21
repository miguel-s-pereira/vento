type RadiusFilterProps = {
  value: number | null;
  onValueChange: (value: number | null) => void;
};

function RadiusFilter({ value, onValueChange }: RadiusFilterProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-vento-text">
      Raio de distância em linha reta
      <select
        value={value ?? ""}
        onChange={(event) =>
          onValueChange(
            event.target.value === "" ? null : Number(event.target.value),
          )
        }
        className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        <option value="">Sem limite de distância</option>
        <option value="0.5">Até 500 m</option>
        <option value="2">Até 2 km</option>
        <option value="5">Até 5 km</option>
        <option value="10">Até 10 km</option>
      </select>
    </label>
  );
}

export default RadiusFilter;