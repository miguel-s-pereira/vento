import BookmarkIcon from "./icons/BookmarkIcon";
import OpenInNewIcon from "./icons/OpenInNewIcon";
import ShareIcon from "./icons/ShareIcon";

export type DetailsActionBarProps = {
  sourceUrl?: string;
};

function DetailsActionBar({ sourceUrl }: DetailsActionBarProps) {
  return (
    <footer className="fixed bottom-0 inset-x-0 z-40 bg-vento-bg/90 backdrop-blur-xl p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex justify-center items-center max-w-md mx-auto gap-2">
        <div aria-hidden="true" className="flex gap-2 shrink-0">
          <div className="size-12 rounded-full bg-[#292a2d] text-vento-text flex justify-center items-center">
            <BookmarkIcon />
          </div>
          <div className="size-12 rounded-full bg-[#292a2d] text-vento-text flex justify-center items-center">
            <ShareIcon size={22} />
          </div>
        </div>
        {sourceUrl ? (
          <a
            href={sourceUrl}
            className="h-12 flex items-center justify-center gap-2 flex-1 rounded-full bg-vento-yellow text-[#735b00] text-base font-semibold leading-[22px] tracking-[-0.01em] px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow hover:brightness-105 transition-all shadow-lg shadow-vento-yellow/20"
          >
            Ver na fonte original
            <OpenInNewIcon />
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="h-12 flex items-center justify-center gap-2 flex-1 rounded-full bg-vento-yellow text-[#735b00] text-base font-semibold leading-[22px] tracking-[-0.01em] px-4 disabled:opacity-50 shadow-lg shadow-vento-yellow/20"
          >
            Sem fonte original
          </button>
        )}
      </div>
    </footer>
  );
}

export default DetailsActionBar;
