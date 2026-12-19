/** Date-only helpers. Everything is UTC so results never shift with the viewer's timezone. */
const DAY_MS = 86_400_000;
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "YYYY-MM-DD"; these strings sort in date order. */
export type IsoDate = string;
export type DateRange = Readonly<{ start: IsoDate; end: IsoDate }>;
export type Month = Readonly<{ year: number; month: number }>;

const parse = (iso: IsoDate) => new Date(`${iso}T00:00:00Z`);

export function toIso(year: number, month: number, day: number): IsoDate {
  return new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);
}

export function monthLabel({ year, month }: Month): string {
  return `${MONTHS[month]} ${year}`;
}

export function shiftMonth({ year, month }: Month, by: number): Month {
  const date = new Date(Date.UTC(year, month + by, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
}

/** Cells for a Monday-first grid; null marks blanks before the 1st. */
export function monthCells({ year, month }: Month): Array<IsoDate | null> {
  const lead = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: total }, (_, index) => toIso(year, month, index + 1)),
  ];
}

export function inRange(date: IsoDate, { start, end }: DateRange): boolean {
  return date >= start && date <= end;
}

export function rangesOverlap(a: DateRange, b: DateRange): boolean {
  return a.start <= b.end && b.start <= a.end;
}

export function countDays({ start, end }: DateRange): number {
  return Math.round((parse(end).getTime() - parse(start).getTime()) / DAY_MS) + 1;
}

/** "Tue, Oct 20" */
export function formatDate(iso: IsoDate): string {
  const date = parse(iso);
  const month = MONTHS[date.getUTCMonth()].slice(0, 3);
  return `${WEEKDAYS[date.getUTCDay()]}, ${month} ${date.getUTCDate()}`;
}

/** Splits a range for the date tile: { month: "OCT", days: "15–18" }. */
export function rangeTile({ start, end }: DateRange): { month: string; days: string } {
  const from = parse(start);
  const to = parse(end);
  const short = (date: Date) => MONTHS[date.getUTCMonth()].slice(0, 3).toUpperCase();
  const month = short(from) === short(to) ? short(from) : `${short(from)}–${short(to)}`;
  const days =
    start === end ? String(from.getUTCDate()) : `${from.getUTCDate()}–${to.getUTCDate()}`;
  return { month, days };
}

/** First click starts a range, the second completes it, the third starts again. */
export function pickDay(range: DateRange | null, day: IsoDate): DateRange {
  if (!range || range.start !== range.end || day < range.start) return { start: day, end: day };
  return { start: range.start, end: day };
}
