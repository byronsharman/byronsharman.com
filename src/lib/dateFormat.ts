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
    endDate.getUTCFullYear() === startDate.getUTCFullYear() &&
    endDate.getUTCMonth() === startDate.getUTCMonth()
    ? endDateStr
    : `${formatMonthYear(startDate)} – ${endDateStr}`;
}
