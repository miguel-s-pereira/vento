import { useRef } from "react";

import EventIcon from "./icons/EventIcon";
import SelectionIndicator from "./icons/SelectionIndicator";

import type { DateRange } from "../types/dateFilter";

import {
  formatDateForInput,
  formatFullDate,
  getWeekendRange,
} from "../utils/date";
import CalendarMonthIcon from "./icons/CalendarMonthIcon";

type DateFilterProps = {
  value: DateRange | null;
  onValueChange: (value: DateRange | null) => void;
};

function createSingleDayRange(value: string): DateRange | null {
  return value ? { start: value, end: value } : null;
}

function DateFilter({ value, onValueChange }: DateFilterProps) {
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const today = formatDateForInput(new Date());

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = formatDateForInput(tomorrowDate);

  const weekend = getWeekendRange(new Date());

  const isWeekendSelected =
    value?.start === weekend.start && value?.end === weekend.end;

  const singleDate =
    value !== null && value.start === value.end ? value.start : "";

  function selectToday() {
    onValueChange(createSingleDayRange(today));
  }

  function selectTomorrow() {
    onValueChange(createSingleDayRange(tomorrow));
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 w-full mb-2">
        <h3 className="flex items-center gap-1">
          <EventIcon />
          <span className="text-[14px] font-semibold leading-[18px] tracking-[0.02em] text-[#e3e2e6]">
            Quando
          </span>
        </h3>
        <span className="text-[11px] font-medium leading-[14px] tracking-[0.04em] text-[#c4c6cf]">
          {singleDate !== "" ? formatFullDate(singleDate) : ""}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={selectToday}
          aria-pressed={singleDate === today}
          className={`flex items-center justify-between text-left h-11 rounded-xl px-4 text-xs font-semibold leading-[16px] tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
            singleDate === today
              ? "bg-vento-yellow text-[#735b00] shadow-xs"
              : "bg-[#292a2d] text-vento-text hover:bg-[#343538]"
          }`}
        >
          Hoje
          <SelectionIndicator isSelected={singleDate === today} />
        </button>

        <button
          type="button"
          onClick={selectTomorrow}
          aria-pressed={singleDate === tomorrow}
          className={`flex items-center justify-between text-left h-11 rounded-xl px-4 text-xs font-semibold leading-[16px] tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
            singleDate === tomorrow
              ? "bg-vento-yellow text-[#735b00] shadow-xs"
              : "bg-[#292a2d] text-vento-text hover:bg-[#343538]"
          }`}
        >
          Amanhã
          <SelectionIndicator isSelected={singleDate === tomorrow} />
        </button>

        <button
          type="button"
          onClick={() => onValueChange(weekend)}
          aria-pressed={isWeekendSelected}
          className={`flex items-center justify-between text-left h-11 rounded-xl px-4 text-xs font-semibold leading-[16px] tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
            isWeekendSelected
              ? "bg-vento-yellow text-[#735b00] shadow-xs"
              : "bg-[#292a2d] text-vento-text hover:bg-[#343538]"
          }`}
        >
          Este fim de semana
          <SelectionIndicator isSelected={isWeekendSelected} />
        </button>

        <button
          type="button"
          onClick={() => dateInputRef.current?.showPicker()}
          className="bg-[#292a2d] text-[#d0c6ae] flex items-center justify-between text-left h-11 rounded-xl px-4 text-xs font-semibold leading-[16px] tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow group"
        >
          <span className="truncate text-[#c4c6cf] group-hover:text-vento-text">Escolher data...</span>
          <CalendarMonthIcon />
        </button>
      </div>

      {value !== null && value.start !== value.end && (
        <p className="sr-only">
          Período selecionado: {value.start.split("-").reverse().join("/")}
          {" a "}
          {value.end.split("-").reverse().join("/")}
        </p>
      )}

      <p id="date-filter-help" className="sr-only">
        A data filtra apenas os acontecimentos. Os locais permanentes continuam
        visíveis, sem confirmação do horário de abertura.
      </p>
      <label className="sr-only focus-within:not-sr-only">
        Data dos acontecimentos
        <input
          ref={dateInputRef}
          type="date"
          aria-describedby="date-filter-help"
          value={singleDate}
          onChange={(event) =>
            onValueChange(createSingleDayRange(event.target.value))
          }
          className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 scheme-dark focus-visible:outline-2 focus-visible:outline-vento-yellow"
        />
      </label>
    </div>
  );
}

export default DateFilter;
