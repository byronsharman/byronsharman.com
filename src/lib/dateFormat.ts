import type { Experience } from "$lib/types";

function formatMonthYear(date: Date): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(date);
}

export function dateRangeFormat(
  startDate: Date,
  endDate: Experience["endDate"],
): string {
  const endDateStr =
    endDate === "ongoing" ? "present" : formatMonthYear(endDate);
  return endDate instanceof Date &&
    endDate.getFullYear() === startDate.getFullYear() &&
    endDate.getMonth() === startDate.getMonth()
    ? endDateStr
    : `${formatMonthYear(startDate)} – ${endDateStr}`;
}
