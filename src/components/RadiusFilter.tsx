import RadarIcon from "./icons/RadarIcon";
import InfoIcon from "./icons/InfoIcon";

type RadiusFilterProps = {
  value: number | null;
  onValueChange: (value: number | null) => void;
};

function RadiusFilter({ value, onValueChange }: RadiusFilterProps) {
  return (
    <div className="bg-[#1b1b1f] rounded-2xl p-4">
      <fieldset className="flex flex-col gap-2 text-sm text-vento-text">
        <legend className="flex flex-wrap items-center justify-between gap-2 w-full">
          <span className="flex items-center gap-1">
            <RadarIcon />
            <span className="text-[14px] font-semibold leading-[18px] tracking-[0.02em] text-[#e3e2e6]">
              Raio de distância
            </span>
          </span>

          <span className="rounded-full bg-vento-elevated px-2 py-[2px] text-xs font-semibold leading-[16px] tracking-[0.03em] text-vento-yellow">
            {value === null
              ? "Sem limite"
              : `${value.toLocaleString("pt-PT")} km`}
          </span>
        </legend>
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#292a2d] p-1 mt-2">
          {[
            { label: "5 km", value: 5 },
            { label: "10 km", value: 10 },
            { label: "15 km", value: 15 },
            { label: "25 km", value: 25 },
          ].map((option) => (
            <label
              key={option.label}
              className="flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-lg px-3 text-xs font-semibold leading-[16px] tracking-[0.03em] has-checked:bg-vento-yellow has-checked:text-[#735b00] has-checked:text-sm has-checked:leading-[18px] has-checked:tracking-[0.02em] has-checked:shadow-md focus-within:outline-2 focus-within:outline-vento-yellow text-[#d0c6ae]"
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
        <p className="text-xs font-normal leading-4 tracking-[0.01em] text-[#d0c6ae] flex items-center gap-1">
          <InfoIcon />
          {value === null
            ? "A mostrar experiências sem limite de distância"
            : `A mostrar experiências até ${value.toLocaleString("pt-PT")} km da referência`}
        </p>
        <p className="text-xs font-normal leading-4 tracking-[0.01em] text-[#d0c6ae] flex items-center gap-1">
          Os eventos com localização por confirmar continuam disponíveis numa secção separada.
        </p>
      </fieldset>
    </div>
  );
}

export default RadiusFilter;
