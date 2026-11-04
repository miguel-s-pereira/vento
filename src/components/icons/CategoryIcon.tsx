type CategoryIconProps = {
  symbol: string;
  isSelected: boolean;
};

function CategoryIcon({ symbol, isSelected }: CategoryIconProps) {
  return (
    <span
      className={`font-icons text-[20px] font-normal tracking-normal leading-none ${
        !isSelected ? "text-[#d0c6ae]" : ""
      }`}
      aria-hidden="true"
    >
      {symbol}
    </span>
  );
}

export default CategoryIcon;
