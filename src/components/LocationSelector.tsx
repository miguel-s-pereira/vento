import type { ReferenceLocation } from "../types/location";

type LocationSelectorProps = {
  locations: ReferenceLocation[];
  value: string;
  onValueChange: (value: string) => void;
};

function LocationSelector({
  locations,
  value,
  onValueChange,
}: LocationSelectorProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-vento-text">
      Ponto de referência de demonstração
      <select
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-vento-yellow"
      >
        {locations.map((location) => (
          <option key={location.id} value={location.id}>
            {location.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default LocationSelector;