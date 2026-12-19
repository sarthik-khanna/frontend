import { CaretDownIcon, PlusIcon, XIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { rangeTile } from "@/lib/calendar";
import type { UnavailablePeriod } from "@/lib/unavailable";

export type BookingRules = Readonly<{ gap: string; notice: string; horizon: string }>;

export const RECOMMENDED_RULES: BookingRules = {
  gap: "15 min",
  notice: "24 hours",
  horizon: "30 days ahead",
};

type RuleField = { key: keyof BookingRules; label: string; options: readonly string[] };

const RULE_FIELDS: readonly RuleField[] = [
  { key: "gap", label: "Break between calls", options: ["No break", "15 min", "30 min", "1 hour"] },
  {
    key: "notice",
    label: "Notice before a booking",
    options: ["2 hours", "12 hours", "24 hours", "48 hours"],
  },
  {
    key: "horizon",
    label: "Book up to",
    options: ["14 days ahead", "30 days ahead", "60 days ahead"],
  },
];

type CardProps = { title: string; body: string; children: ReactNode };

function Card({ title, body, children }: CardProps) {
  return (
    <section aria-label={title} className="rounded-2xl border border-line bg-white p-5">
      <h2 className="text-[15px] font-semibold">{title}</h2>
      <p className="mt-1.5 text-[12px] leading-[18px] text-secondary">{body}</p>
      {children}
    </section>
  );
}

type UnavailableCardProps = {
  periods: readonly UnavailablePeriod[];
  onRemove: (period: UnavailablePeriod) => void;
  onAdd: () => void;
};

export function UnavailableCard({ periods, onRemove, onAdd }: UnavailableCardProps) {
  return (
    <Card
      title="Unavailable days"
      body="No one can book you on these days. If your AI agent is on, it still takes brand calls."
    >
      {periods.map((period) => {
        const { month, days } = rangeTile(period);
        const note = period.note || "Unavailable";
        return (
          <div
            key={period.start}
            className="mt-3 flex items-center gap-3 rounded-[10px] bg-tint px-3 py-2.5"
          >
            <p className="min-w-12 text-center">
              <span className="block text-[10px] font-semibold tracking-[0.5px] text-muted">
                {month}
              </span>
              <span className="mt-0.5 block text-[14px] font-semibold">{days}</span>
            </p>
            <p className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{note}</span>
              <span className="mt-0.5 block text-[12px] text-secondary">Unavailable all day</span>
            </p>
            <button
              type="button"
              aria-label={`Remove ${note}, ${month} ${days}`}
              onClick={() => onRemove(period)}
              className="text-secondary"
            >
              <XIcon size={14} />
            </button>
          </div>
        );
      })}
      <Button variant="outline" onClick={onAdd} className="mt-3 w-full">
        <PlusIcon size={14} aria-hidden />
        Add unavailable days
      </Button>
    </Card>
  );
}

type RulesCardProps = { rules: BookingRules; onChange: (rules: BookingRules) => void };

export function RulesCard({ rules, onChange }: RulesCardProps) {
  return (
    <Card title="Booking rules" body="Recommended settings — most creators keep these.">
      <div className="mt-3 flex flex-col gap-2.5">
        {RULE_FIELDS.map(({ key, label, options }) => (
          <label key={key} className="flex items-center justify-between gap-3 text-[13px]">
            {label}
            <span className="relative">
              <select
                value={rules[key]}
                onChange={(event) => onChange({ ...rules, [key]: event.target.value })}
                className="h-[33px] appearance-none rounded-lg border border-line-strong bg-white pr-8 pl-3 text-[13px] font-medium"
              >
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <CaretDownIcon
                size={11}
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
              />
            </span>
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange(RECOMMENDED_RULES)}
        className="mt-3 text-[12px] font-medium text-secondary underline underline-offset-2"
      >
        Reset to recommended
      </button>
    </Card>
  );
}

export function BarterCard() {
  return (
    <Card
      title="Barter collaborations"
      body="Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count."
    >
      <p className="mt-3 flex items-center gap-2 text-[12px] font-medium text-success">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-success" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="mt-2 text-[12px] leading-[18px] text-muted">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </Card>
  );
}
