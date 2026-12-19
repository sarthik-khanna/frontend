"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DAYS,
  defaultCopyTargets,
  formatBlock,
  joinDays,
  sameHours,
  type Day,
  type WeeklyHours,
} from "@/lib/availability";
import { cx } from "@/lib/cx";
import { useDismiss } from "./use-dismiss";

type CopyHoursProps = {
  from: Day;
  hours: WeeklyHours;
  onCopy: (days: readonly Day[]) => void;
  onClose: () => void;
};

function copyLabel(days: readonly Day[]): string {
  return days.length === 1 ? `Copy to ${days[0]}` : `Copy to ${days.length} days`;
}

export function CopyHours({ from, hours, onCopy, onClose }: CopyHoursProps) {
  const [picked, setPicked] = useState(() => defaultCopyTargets(hours, from));
  const ref = useDismiss<HTMLDivElement>(true, onClose);
  const others = DAYS.filter((day) => day !== from);
  const matching = others.filter((day) => sameHours(hours[day], hours[from]));

  const toggle = (day: Day) =>
    setPicked(picked.includes(day) ? picked.filter((item) => item !== day) : [...picked, day]);

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`Copy ${from}’s hours to`}
      className="shadow-panel absolute top-full right-0 z-20 mt-1.5 w-[280px] rounded-[14px] border border-line bg-white p-4"
    >
      <h3 className="text-[14px] font-semibold">Copy {from}’s hours to</h3>
      <p className="mt-1 text-[12px] text-secondary">
        {hours[from].blocks.map(formatBlock).join(", ")}
      </p>
      <ul className="mt-3 flex flex-col gap-2.5">
        {others.map((day) => {
          const same = matching.includes(day);
          return (
            <li key={day} className="flex items-center gap-2.5 text-[13px]">
              <Checkbox
                size={18}
                label={`Copy to ${day}`}
                checked={same || picked.includes(day)}
                disabled={same}
                onChange={() => toggle(day)}
              />
              <span className={cx("font-medium", same && "text-disabled")}>{day}</span>
              {same && <span className="ml-auto text-[12px] text-muted">Same hours</span>}
              {!same && !hours[day].enabled && (
                <span className="ml-auto text-[12px] text-muted">Turns it on</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[12px] text-muted">
        {matching.length > 0
          ? `${joinDays(matching)} already ${matching.length === 1 ? "has" : "have"} these hours — nothing to copy there.`
          : "Replaces the hours on the days you pick."}
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={picked.length === 0}
          onClick={() => onCopy(picked)}
          className="disabled:bg-line disabled:text-disabled"
        >
          {copyLabel(picked)}
        </Button>
      </div>
    </div>
  );
}
