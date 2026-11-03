type SelectionIndicatorProps = {
  isSelected: boolean;
};

function SelectionIndicator({ isSelected }: SelectionIndicatorProps) {
  return (
    <span
      className={`font-icons text-[18px] font-normal tracking-normal leading-none ${
        !isSelected
          ? "text-[#d0c6ae]"
          : ""
      }`}
      aria-hidden="true"
    >
      {isSelected ? "radio_button_checked" : "radio_button_unchecked"}
    </span>
  );
}

export default SelectionIndicator;
