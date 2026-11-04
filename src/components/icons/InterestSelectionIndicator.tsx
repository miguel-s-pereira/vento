type InterestSelectionIndicatorProps = {
  isSelected: boolean;
};

function InterestSelectionIndicator({
  isSelected,
}: InterestSelectionIndicatorProps) {
  return (
    <span
      className={`font-icons text-[18px] font-normal tracking-normal leading-none ${
        isSelected ? "" : "text-[#4d4634]"
      }`}
      aria-hidden="true"
    >
      {isSelected ? "check_circle" : "add_circle"}
    </span>
  );
}

export default InterestSelectionIndicator;
