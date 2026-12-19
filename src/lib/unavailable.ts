import { inRange, type DateRange, type IsoDate, type Month } from "./calendar";

export type UnavailablePeriod = DateRange & Readonly<{ note: string }>;
export type BookedCall = Readonly<{ name: string; date: IsoDate; detail: string }>;

/** Fixed so the demo always matches the October 2026 calendar in the design. */
export const FIRST_OPEN_DAY: IsoDate = "2026-10-12";
export const FIRST_MONTH: Month = { year: 2026, month: 9 };

export const DEFAULT_UNAVAILABLE: readonly UnavailablePeriod[] = [
  { start: "2026-10-15", end: "2026-10-18", note: "Travelling" },
];

const BOOKED_CALLS: readonly BookedCall[] = [
  { name: "Ananya Rao", date: "2026-10-21", detail: "6:00 PM · Voice" },
  { name: "Mamaearth", date: "2026-10-22", detail: "2:00 PM · Video" },
];

export function callsWithin(range: DateRange): BookedCall[] {
  return BOOKED_CALLS.filter(({ date }) => inRange(date, range));
}

export function addPeriod(
  periods: readonly UnavailablePeriod[],
  added: UnavailablePeriod,
): UnavailablePeriod[] {
  return [...periods, added].sort((a, b) => a.start.localeCompare(b.start));
}
