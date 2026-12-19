"use client";

import { WarningIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import {
  countDays,
  formatDate,
  pickDay,
  rangesOverlap,
  rangeTile,
  type DateRange,
} from "@/lib/calendar";
import { callsWithin, type BookedCall, type UnavailablePeriod } from "@/lib/unavailable";
import { MonthCalendar } from "./month-calendar";

const MAX_NOTE = 60;

function describe(range: DateRange): string {
  const days = countDays(range);
  if (days === 1) return `${formatDate(range.start)} · 1 day unavailable`;
  return `${formatDate(range.start)} – ${formatDate(range.end)} · ${days} days unavailable`;
}

function takenLabel(period: UnavailablePeriod): string {
  const { month, days } = rangeTile(period);
  const name = month.charAt(0) + month.slice(1).toLowerCase();
  return `${name} ${days} is already unavailable${period.note ? ` (${period.note})` : ""}`;
}

function BookedWarning({ calls }: { calls: readonly BookedCall[] }) {
  const summary = calls.length === 1 ? "1 booked call falls" : `${calls.length} booked calls fall`;
  return (
    <div role="status" className="rounded-xl bg-warning-tint px-4 py-3.5 text-[12px]">
      <p className="flex items-center gap-2 text-[13px] font-semibold text-warning">
        <WarningIcon size={16} aria-hidden />
        {summary} on these days
      </p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {calls.map((call) => (
          <li key={call.name} className="flex flex-wrap justify-between gap-x-3">
            <span className="font-semibold">{call.name}</span>
            <span className="text-secondary">
              {formatDate(call.date)} · {call.detail}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 leading-[18px] text-secondary">
        These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your
        booking link to pick another time.
      </p>
    </div>
  );
}

type AddDaysModalProps = {
  periods: readonly UnavailablePeriod[];
  onClose: () => void;
  onAdd: (period: UnavailablePeriod) => void;
};

export function AddDaysModal({ periods, onClose, onAdd }: AddDaysModalProps) {
  const [range, setRange] = useState<DateRange | null>(null);
  const [note, setNote] = useState("");
  const clash = range !== null && periods.some((period) => rangesOverlap(period, range));
  const calls = range ? callsWithin(range) : [];

  return (
    <Modal
      label="Add unavailable days"
      onClose={onClose}
      className="shadow-float m-auto flex w-[560px] max-w-full flex-col gap-[18px] rounded-[18px] bg-white p-5 sm:p-7"
    >
      <header className="flex justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-semibold">Add unavailable days</h2>
          <p className="mt-1 text-[13px] text-secondary">
            Pick the days you’re not available. No one can book you on these days.
          </p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="self-start text-secondary"
        >
          <XIcon size={18} />
        </button>
      </header>

      <div>
        <MonthCalendar
          range={range}
          blocked={periods}
          onPick={(day) => setRange(pickDay(range, day))}
        />
        {periods.map((period) => (
          <p key={period.start} className="mt-2 text-[12px] text-muted">
            {takenLabel(period)}
          </p>
        ))}
      </div>

      {range && (
        <p className="rounded-[10px] bg-sand px-3.5 py-2.5 text-[13px] font-semibold">
          {describe(range)}
        </p>
      )}
      {clash && (
        <p role="alert" className="text-[12px] text-danger-text">
          Some of these days are already unavailable. Pick a range that doesn’t include them.
        </p>
      )}

      <div>
        <label htmlFor="days-note" className="text-[13px] font-semibold">
          Note for yourself <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="days-note"
          value={note}
          maxLength={MAX_NOTE}
          placeholder="Goa shoot"
          onChange={(event) => setNote(event.target.value)}
          className="mt-2 h-11 w-full rounded-[10px] border border-line px-3.5 text-[14px] placeholder:text-muted focus:border-ink focus:outline-none"
        />
      </div>

      {calls.length > 0 && <BookedWarning calls={calls} />}

      <footer className="flex justify-end gap-2.5">
        <Button variant="outline" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button
          size="md"
          disabled={!range || clash}
          onClick={() => range && onAdd({ ...range, note: note.trim() })}
          className="disabled:bg-line disabled:text-disabled"
        >
          Add unavailable days
        </Button>
      </footer>
    </Modal>
  );
}
