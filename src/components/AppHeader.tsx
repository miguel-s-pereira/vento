import BrandMark from "./BrandMark";
import NearMeIcon from "./icons/NearMeIcon";
import ExpandMoreIcon from "./icons/ExpandMoreIcon";
import NotificationsIcon from "./icons/NotificationsIcon";
import PersonIcon from "./icons/PersonIcon";

type AppHeaderProps = {
  location: string;
};

function AppHeader({ location }: AppHeaderProps) {
  return (
    <header className="relative z-40 shrink-0 bg-vento-bg">
      <div className="flex h-16 items-center gap-2 px-4">
        <BrandMark />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1">
            <p className="text-base font-semibold leading-[22px] tracking-[-0.01em] text-[#fff4dd]">
              Vento
            </p>

            <p className="text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#d0c6ae]">
              Explorar
            </p>
          </div>

          <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#d0c6ae]">
            <NearMeIcon />

            <span className="truncate">{location}</span>

            <ExpandMoreIcon />
          </p>
        </div>

        <div aria-hidden="true" className="flex shrink-0 items-center gap-1">
          <div className="relative flex size-11 items-center justify-center gap-1 rounded-full bg-vento-surface text-[#d0c6ae]">
            <NotificationsIcon />

            <span className="size-1.5 rounded-full bg-vento-yellow" />
          </div>

          <div className="flex size-8 items-center justify-center rounded-full bg-[#fff4dd] text-[#3c2f00]">
            <PersonIcon />
          </div>
        </div>
      </div>
    </header>
  );
}

export default AppHeader;
