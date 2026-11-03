import type { ReferenceLocation } from "../types/location";
import LocationOnIcon from "./icons/LocationOnIcon";
import NearMeIcon from "./icons/NearMeIcon";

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
    <div className="space-y-3">
      <label className="flex flex-col gap-2 text-sm text-vento-text">
        <span className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-[14px] font-semibold leading-[18px] tracking-[0.02em]">
            <LocationOnIcon />
            Localização
          </span>
          <span className="text-[11px] font-medium leading-[14px] tracking-[0.04em] text-vento-yellow">
            Ponto de partida
          </span>
        </span>
        <div className="flex items-center gap-1 min-h-12 w-full rounded-xl bg-[#292a2d] px-3 py-2">
          <NearMeIcon size={20} />
          <select
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            className="min-w-0 text-sm focus-visible:outline-2 focus-visible:outline-vento-yellow flex-1"
          >
            {locations.map((location) => (
              <option key={location.id} value={location.id}>
                {location.label}
              </option>
            ))}
          </select>
        </div>
      </label>

      <div
        role="group"
        aria-label="Pontos de referência de demonstração"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {locations.map((location) => (
          <button
            key={location.id}
            type="button"
            onClick={() => onValueChange(location.id)}
            aria-pressed={value === location.id}
            aria-label={`Usar ${location.label}`}
            className={`min-h-11 shrink-0 rounded-full px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
              value === location.id
                ? "bg-vento-yellow text-vento-bg"
                : "bg-[#292a2d] text-vento-text"
            }`}
          >
            {location.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );
}

export default LocationSelector;
