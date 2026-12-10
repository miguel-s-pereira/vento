import BrandMark from "./BrandMark";
import ArrowBackIcon from "./icons/ArrowBackIcon";

export type DetailsHeaderProps = {
  city: string;
  onBack: () => void;
};

function DetailsHeader({ city, onBack }: DetailsHeaderProps) {
  return (
    <header className="relative z-40 shrink-0 bg-vento-bg">
      <div className="flex h-16 items-center gap-2 px-4">
        <button
          type="button"
          aria-label="Voltar à exploração"
          className="text-vento-text w-11 h-11 shrink-0 flex justify-center items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow"
          onClick={onBack}
        >
          <ArrowBackIcon />
        </button>
        <BrandMark />
        <div className="min-w-0 flex-1">
          <p className="text-vento-text text-base font-semibold leading-[22px] tracking-[-0.01em] truncate">
            Detalhe da experiência
          </p>
          <p className="text-[#d0c6ae] text-[11px] font-medium leading-[14px] tracking-[0.04em] truncate">
            {city}
          </p>
        </div>
      </div>
    </header>
  );
}

export default DetailsHeader;
