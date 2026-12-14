import type { DateRange } from "../types/dateFilter";

export function formatDateForInput(date: Date): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatExperienceDate(value: string): string {
  return new Intl.DateTimeFormat("pt-PT", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Lisbon",
  }).format(new Date(value));
}

export function formatExperienceTime(value: string): string {
  return new Intl.DateTimeFormat("pt-PT", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Lisbon",
  }).format(new Date(value));
}

export function formatFullDate(value: string): string {
  return new Intl.DateTimeFormat("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Lisbon",
  }).format(new Date(value));
}

export function formatShortDate(value: string): string {
  return new Intl.DateTimeFormat("pt-PT", {
    day: "numeric",
    month: "short",
    timeZone: "Europe/Lisbon",
  }).format(new Date(value));
}

export function getUpcomingDates(dates: string[], today: string): string[] {
  const validDates = dates.filter((date) => date >= today).sort();
  return validDates;
}

export function formatExperienceDates(dates: string[]): string {
  return dates.map((date) => formatShortDate(date)).join(" · ");
}

export function getWeekendRange(referenceDate: Date): DateRange {
  const today = formatDateForInput(referenceDate);
  const saturday = new Date(`${today}T00:00:00Z`);
  const weekday = saturday.getUTCDay();

  const daysUntilSaturday = weekday === 0 ? -1 : 6 - weekday;

  saturday.setUTCDate(saturday.getUTCDate() + daysUntilSaturday);

  const sunday = new Date(saturday);
  sunday.setUTCDate(sunday.getUTCDate() + 1);

  return {
    start: saturday.toISOString().slice(0, 10),
    end: sunday.toISOString().slice(0, 10),
  };
}

export function matchesDateRange(
  dateList: string[],
  dateRange: DateRange | null,
): boolean {
  if (
    dateRange === null ||
    dateList.some((date) => date >= dateRange.start && date <= dateRange.end)
  ) {
    return true;
  } else {
    return false;
  }
}
