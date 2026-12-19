"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useState } from "react";
import {
  formatDate,
  inRange,
  monthCells,
  monthLabel,
  shiftMonth,
  type DateRange,
  type IsoDate,
} from "@/lib/calendar";
import { cx } from "@/lib/cx";
import { FIRST_MONTH, FIRST_OPEN_DAY } from "@/lib/unavailable";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type DayCellProps = {
  day: IsoDate;
  range: DateRange | null;
  taken: boolean;
  onPick: (day: IsoDate) => void;
};

function DayCell({ day, range, taken, onPick }: DayCellProps) {
  const selected = range !== null && inRange(day, range);
  const isEnd = day === range?.start || day === range?.end;
  return (
    <button
      type="button"
      disabled={taken || day < FIRST_OPEN_DAY}
      aria-label={`${formatDate(day)}${taken ? ", already unavailable" : ""}`}
      aria-pressed={selected}
      onClick={() => onPick(day)}
      className={cx(
        "h-9 text-[13px] font-medium disabled:text-disabled",
        taken && "bg-sand",
        isEnd && "rounded-lg bg-ink text-white",
        selected && !isEnd && !taken && "bg-line",
        !selected && !taken && "rounded-lg enabled:hover:bg-tint",
      )}
    >
      {Number(day.slice(-2))}
    </button>
  );
}

type MonthCalendarProps = {
  range: DateRange | null;
  blocked: readonly DateRange[];
  onPick: (day: IsoDate) => void;
};

export function MonthCalendar({ range, blocked, onPick }: MonthCalendarProps) {
  const [month, setMonth] = useState(FIRST_MONTH);
  const isFirst = month.year === FIRST_MONTH.year && month.month === FIRST_MONTH.month;

  return (
    <div className="rounded-xl border border-line p-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={isFirst}
          onClick={() => setMonth(shiftMonth(month, -1))}
          className="p-1 disabled:text-disabled"
        >
          <CaretLeftIcon size={14} />
        </button>
        <h3 aria-live="polite" className="text-[14px] font-semibold">
          {monthLabel(month)}
        </h3>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setMonth(shiftMonth(month, 1))}
          className="p-1"
        >
          <CaretRightIcon size={14} />
        </button>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-y-0.5 text-center">
        {WEEKDAYS.map((day) => (
          <span key={day} aria-hidden className="py-2 text-[11px] font-medium text-muted">
            {day}
          </span>
        ))}
        {monthCells(month).map((day, index) =>
          day ? (
            <DayCell
              key={day}
              day={day}
              range={range}
              taken={blocked.some((period) => inRange(day, period))}
              onPick={onPick}
            />
          ) : (
            <span key={`blank-${index}`} />
          ),
        )}
      </div>
    </div>
  );
}
