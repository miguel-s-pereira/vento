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
      <span className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-base font-semibold">Localização</span>
        <span className="text-xs text-vento-yellow">Ponto de partida</span>
      </span>
      <select
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className="min-h-12 w-full min-w-0 rounded-xl bg-[#292a2d] px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-vento-yellow"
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
