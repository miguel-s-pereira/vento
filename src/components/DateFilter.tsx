import type { DateRange } from "../types/dateFilter";

import { formatDateForInput, getWeekendRange } from "../utils/date";

type DateFilterProps = {
  value: DateRange | null;
  onValueChange: (value: DateRange | null) => void;
};

function createSingleDayRange(value: string): DateRange | null {
  return value ? { start: value, end: value } : null;
}

function DateFilter({ value, onValueChange }: DateFilterProps) {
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
      <label className="mb-4 flex flex-col gap-2 text-sm text-vento-text">
        Data dos acontecimentos
        <input
          type="date"
          aria-describedby="date-filter-help"
          value={singleDate}
          onChange={(event) =>
            onValueChange(createSingleDayRange(event.target.value))
          }
          className="min-h-11 rounded-xl bg-vento-surface px-3 py-2 scheme-dark focus-visible:outline-2 focus-visible:outline-vento-yellow"
        />
      </label>

      {value !== null && value.start !== value.end && (
        <p className="mb-4 text-sm text-vento-yellow">
          Período selecionado: {value.start.split("-").reverse().join("/")}
          {" a "}
          {value.end.split("-").reverse().join("/")}
        </p>
      )}

      <p id="date-filter-help" className="mb-4 text-sm text-vento-muted">
        A data filtra apenas os acontecimentos. Os locais permanentes continuam
        visíveis, sem confirmação do horário de abertura.
      </p>
      <div className="mb-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={selectToday}
          aria-pressed={singleDate === today}
          className={`min-h-11 rounded-full px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
            singleDate === today
              ? "bg-vento-yellow text-vento-bg"
              : "bg-vento-surface text-vento-text"
          }`}
        >
          Hoje
        </button>

        <button
          type="button"
          onClick={selectTomorrow}
          aria-pressed={singleDate === tomorrow}
          className={`min-h-11 rounded-full px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
            singleDate === tomorrow
              ? "bg-vento-yellow text-vento-bg"
              : "bg-vento-surface text-vento-text"
          }`}
        >
          Amanhã
        </button>

        <button
          type="button"
          onClick={() => onValueChange(weekend)}
          aria-pressed={isWeekendSelected}
          className={`min-h-11 rounded-full px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow ${
            isWeekendSelected
              ? "bg-vento-yellow text-vento-bg"
              : "bg-vento-surface text-vento-text"
          }`}
        >
          Este fim de semana
        </button>

        <button
          type="button"
          onClick={() => onValueChange(null)}
          disabled={value === null}
          className="min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm text-vento-text focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50"
        >
          Limpar data
        </button>
      </div>
    </div>
  );
}

export default DateFilter;
