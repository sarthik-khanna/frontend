export type CallKind = "Video" | "Voice";

export type CallRequest = Readonly<{
  id: string;
  name: string;
  handle: string;
  history: string;
  fanSince: string;
  kind: CallKind;
  minutes: number;
  price: string;
  respondIn: string;
  when: string;
  shortWhen: string;
  conflict?: string;
  message: string;
}>;

export type UpcomingCall = Readonly<{
  id: string;
  name: string;
  day: string;
  date: number;
  time: string;
  kind: CallKind;
  minutes: number;
  price: string;
}>;

/** Where the next call sits relative to now; each phase is its own Figma frame. */
export const CALL_PHASES = ["upcoming", "soon", "live"] as const;
export type CallPhase = (typeof CALL_PHASES)[number];

export function parseCallPhase(
  value: string | string[] | undefined | null,
  fallback: CallPhase = "upcoming",
): CallPhase {
  return CALL_PHASES.find((phase) => phase === value) ?? fallback;
}

export const firstName = (name: string) => name.split(" ")[0];

export const REQUESTS: readonly CallRequest[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    history: "First-time booking",
    fanSince: "Fan since Aug 2026",
    kind: "Video",
    minutes: 30,
    price: "₹1,500",
    respondIn: "Respond in 22h",
    when: "Thu, Oct 8 · 4:00 – 4:30 PM",
    shortWhen: "Thu, Oct 8 · 4:00 PM",
    conflict: "1 other request for this time",
    message:
      "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    history: "Booked 2 calls before",
    fanSince: "Fan since Mar 2026",
    kind: "Voice",
    minutes: 15,
    price: "₹800",
    respondIn: "Respond in 40h",
    when: "Fri, Oct 9 · 11:00 – 11:15 AM",
    shortWhen: "Fri, Oct 9 · 11:00 AM",
    message: "Quick fitness Q&A, following up on your last reel.",
  },
];

export const UPCOMING: readonly UpcomingCall[] = [
  { id: "kabir", name: "Kabir Singh", day: "TODAY", date: 5, time: "4:00 – 4:30 PM", kind: "Video", minutes: 30, price: "₹1,500" },
  { id: "ananya", name: "Ananya Rao", day: "WED", date: 7, time: "6:00 – 6:15 PM", kind: "Voice", minutes: 15, price: "₹800" },
  { id: "meera", name: "Meera Iyer", day: "SAT", date: 10, time: "12:00 – 12:30 PM", kind: "Video", minutes: 30, price: "₹1,500" },
];

/** Turns an accepted request into a row for the Upcoming list. */
export function toUpcoming(request: CallRequest): UpcomingCall {
  const [date, time] = request.when.split(" · ");
  const [weekday, monthDay] = date.split(", ");
  return {
    id: request.id,
    name: request.name,
    day: weekday.toUpperCase(),
    date: Number(monthDay.split(" ")[1]),
    time,
    kind: request.kind,
    minutes: request.minutes,
    price: request.price,
  };
}

export function mergeUpcoming(
  calls: readonly UpcomingCall[],
  accepted: readonly CallRequest[],
): UpcomingCall[] {
  return [...calls, ...accepted.map(toUpcoming)].sort((a, b) => a.date - b.date);
}
