import BrandMark from "./BrandMark";

type AppHeaderProps = {
  location: string;
};

function AppHeader({ location }: AppHeaderProps) {
  return (
    <header className="relative z-40 shrink-0 bg-vento-bg">
      <div className="flex h-16 items-center gap-2 px-4">
        <BrandMark />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5">
            <p className="text-base font-semibold leading-[22px] tracking-[-0.01em] text-[#fff4dd]">
              Vento
            </p>

            <p className="text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#d0c6ae]">Explorar</p>
          </div>

          <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#d0c6ae]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="size-3.5 shrink-0 text-vento-yellow"
            >
              <path d="m21 3-6.5 18-4-7.5L3 9.5 21 3Z" strokeLinejoin="round" />
            </svg>

            <span className="truncate">{location}</span>
          </p>
        </div>

        <div aria-hidden="true" className="flex shrink-0 items-center gap-2">
          <div className="relative flex size-11 items-center justify-center rounded-full bg-vento-surface text-[#d0c6ae]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>

            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-vento-yellow" />
          </div>

          <div className="flex size-8 items-center justify-center rounded-full bg-[#fff4dd] text-[#3c2f00]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <circle cx="12" cy="8" r="3" />
              <path d="M5 20v-2a7 7 0 0 1 14 0v2H5Z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AppHeader;
