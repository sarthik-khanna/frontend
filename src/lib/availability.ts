export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;
export type Day = (typeof DAYS)[number];

/** Minutes since midnight. */
export type TimeBlock = Readonly<{ start: number; end: number }>;
export type DayHours = Readonly<{ enabled: boolean; blocks: readonly TimeBlock[] }>;
export type WeeklyHours = Readonly<Record<Day, DayHours>>;

const WEEKDAYS: readonly Day[] = DAYS.slice(0, 5);
const SLOT_MINUTES = 30;
const LAST_SLOT = 23 * 60 + 30;
const DEFAULT_BLOCK: TimeBlock = { start: 10 * 60, end: 13 * 60 };

const block = (startHour: number, endHour: number): TimeBlock => ({
  start: startHour * 60,
  end: endHour * 60,
});
const open = (...blocks: TimeBlock[]): DayHours => ({ enabled: true, blocks });

export const DEFAULT_HOURS: WeeklyHours = {
  Monday: open(block(10, 13), block(15, 18)),
  Tuesday: open(block(10, 13), block(14, 18)),
  Wednesday: open(block(10, 18)),
  Thursday: open(block(11, 13), block(14, 18)),
  Friday: open(block(10, 16)),
  Saturday: open(block(11, 14)),
  Sunday: { enabled: false, blocks: [] },
};

const meridiem = (minutes: number) => (minutes < 12 * 60 ? "AM" : "PM");
const clock = (minutes: number) =>
  `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, "0")}`;

export function formatTime(minutes: number): string {
  return `${clock(minutes)} ${meridiem(minutes)}`;
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both share a meridiem. */
export function formatBlock({ start, end }: TimeBlock): string {
  const from = meridiem(start) === meridiem(end) ? clock(start) : formatTime(start);
  return `${from} – ${formatTime(end)}`;
}

export function timeSlots(from: number, to: number = LAST_SLOT): number[] {
  const count = Math.max(0, Math.floor((to - from) / SLOT_MINUTES) + 1);
  return Array.from({ length: count }, (_, index) => from + index * SLOT_MINUTES);
}

export function isSlotInUse(minutes: number, blocks: readonly TimeBlock[]): boolean {
  return blocks.some(({ start, end }) => minutes >= start && minutes <= end);
}

export function overlaps(candidate: TimeBlock, blocks: readonly TimeBlock[]): boolean {
  return blocks.some(({ start, end }) => candidate.start < end && candidate.end > start);
}

/** Proposes two hours, starting an hour after the day's last block. */
export function suggestBlock(blocks: readonly TimeBlock[]): TimeBlock {
  const last = blocks.at(-1);
  if (!last) return DEFAULT_BLOCK;
  const start = Math.min(last.end + 60, LAST_SLOT - SLOT_MINUTES);
  return { start, end: Math.min(start + 120, LAST_SLOT) };
}

export function addBlock(hours: WeeklyHours, day: Day, added: TimeBlock): WeeklyHours {
  const blocks = [...hours[day].blocks, added].sort((a, b) => a.start - b.start);
  return { ...hours, [day]: { enabled: true, blocks } };
}

export function toggleDay(hours: WeeklyHours, day: Day): WeeklyHours {
  const { enabled, blocks } = hours[day];
  const next = !enabled && blocks.length === 0 ? [DEFAULT_BLOCK] : blocks;
  return { ...hours, [day]: { enabled: !enabled, blocks: next } };
}

export function sameHours(a: DayHours, b: DayHours): boolean {
  return (
    a.enabled === b.enabled &&
    a.blocks.length === b.blocks.length &&
    a.blocks.every((item, i) => item.start === b.blocks[i].start && item.end === b.blocks[i].end)
  );
}

export function copyHours(hours: WeeklyHours, from: Day, to: readonly Day[]): WeeklyHours {
  return to.reduce<WeeklyHours>((next, day) => ({ ...next, [day]: hours[from] }), hours);
}

/** Weekdays that differ, or any other open day once the weekdays all match. */
export function defaultCopyTargets(hours: WeeklyHours, from: Day): Day[] {
  const differs = (day: Day) =>
    day !== from && hours[day].enabled && !sameHours(hours[day], hours[from]);
  const weekdays = WEEKDAYS.filter(differs);
  return weekdays.length > 0 ? weekdays : DAYS.filter(differs);
}

export function joinDays(days: readonly Day[]): string {
  const short = days.map((day) => day.slice(0, 3));
  return short.length < 2 ? short.join("") : `${short.slice(0, -1).join(", ")} and ${short.at(-1)}`;
}

/** Removing a day's last block makes the day unavailable. */
export function removeBlock(hours: WeeklyHours, day: Day, removed: TimeBlock): WeeklyHours {
  const blocks = hours[day].blocks.filter(({ start }) => start !== removed.start);
  return { ...hours, [day]: { enabled: blocks.length > 0, blocks } };
}
