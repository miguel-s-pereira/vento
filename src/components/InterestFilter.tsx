import InterestsIcon from "./icons/InterestsIcon";

import { categories } from "../data/categories";
import CategoryIcon from "./icons/CategoryIcon";
import InterestSelectionIndicator from "./icons/InterestSelectionIndicator";
import HubIcon from "./icons/HubIcon";

type InterestFilterProps = {
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
};

function InterestFilter({
  selectedCategories,
  onToggleCategory,
}: InterestFilterProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-vento-text flex items-center justify-between w-full">
        <span className="flex items-center gap-1">
          <InterestsIcon />
          <span className="text-[14px] font-semibold leading-[18px] tracking-[0.02em]">
            Áreas de interesse
          </span>
        </span>

        <span className="text-[11px] font-semibold leading-[14px] tracking-[0.04em] text-[#ffd447]">
          {selectedCategories.length === 1
            ? "1 Selecionada"
            : `${selectedCategories.length} Selecionadas`}
        </span>
      </legend>

      <div className="grid grid-cols-2 gap-1">
        {categories.map((category) => (
          <label
            key={category.category}
            className="flex h-12 items-center justify-between gap-2 rounded-xl bg-[#292a2d] px-4 text-xs font-semibold leading-[16px] tracking-[0.03em] text-vento-text has-checked:bg-vento-yellow not-has-checked:hover:bg-[#343538] has-checked:text-[#735b00] has-checked:shadow-xs focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-vento-yellow active:scale-95 transition-all"
          >
            <input
              type="checkbox"
              value={category.category}
              checked={selectedCategories.includes(category.category)}
              onChange={() => onToggleCategory(category.category)}
              className="sr-only"
            />
            <span className="flex items-center gap-1">
              <CategoryIcon
                symbol={category.symbol}
                isSelected={selectedCategories.includes(category.category)}
              />
              {category.category}
            </span>
            <InterestSelectionIndicator
              isSelected={selectedCategories.includes(category.category)}
            />
          </label>
        ))}
      </div>

      <div className="flex items-start gap-1 mt-2 pt-1 px-1">
        <HubIcon />
        <p className="text-xs font-normal leading-tight tracking-[0.01em] text-[#d0c6ae]">
          Seleciona interesses para filtrar experiências. Sem seleção, incluímos
          todos os interesses.
        </p>
      </div>
    </fieldset>
  );
}

export default InterestFilter;
