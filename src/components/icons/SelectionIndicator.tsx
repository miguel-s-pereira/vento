type SelectionIndicatorProps = {
  isSelected: boolean;
};

function SelectionIndicator({ isSelected }: SelectionIndicatorProps) {
  return (
    <span
      className="font-icons text-[18px] font-normal tracking-normal leading-none"
      aria-hidden="true"
    >
      {isSelected ? "radio_button_checked" : "radio_button_unchecked"}
    </span>
  );
}

export default SelectionIndicator;
