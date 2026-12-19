"use client";

import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import { useState, type KeyboardEvent } from "react";
import { formatTime, isSlotInUse, type TimeBlock } from "@/lib/availability";
import { cx } from "@/lib/cx";
import { useDismiss } from "./use-dismiss";

type TimeSelectProps = {
  label: string;
  value: number;
  slots: readonly number[];
  blocks: readonly TimeBlock[];
  onChange: (minutes: number) => void;
};

/** Arrow keys move between the options that can still be picked. */
function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const options = [...event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled)")];
  const current = options.findIndex((option) => option === document.activeElement);
  options[current + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
}

export function TimeSelect({ label, value, slots, blocks, onChange }: TimeSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}, ${formatTime(value)}`}
        onClick={() => setOpen(!open)}
        className={cx(
          "flex h-[33px] items-center gap-2 rounded-lg border bg-white px-3 text-[13px] font-medium",
          open ? "border-ink" : "border-line-strong",
        )}
      >
        {formatTime(value)}
        <CaretDownIcon size={11} aria-hidden />
      </button>
      {open && (
        <div className="shadow-panel absolute top-full left-0 z-20 mt-1.5 w-[200px] rounded-xl border border-line bg-white p-1.5">
          <div
            role="listbox"
            aria-label={label}
            onKeyDown={moveFocus}
            className="max-h-[220px] overflow-y-auto"
          >
            {slots.map((slot) => {
              const inUse = isSlotInUse(slot, blocks);
              const selected = slot === value;
              return (
                <button
                  key={slot}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  autoFocus={selected}
                  disabled={inUse}
                  onClick={() => {
                    onChange(slot);
                    setOpen(false);
                  }}
                  className={cx(
                    "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[13px]",
                    inUse ? "text-disabled" : "hover:bg-tint",
                    selected && "bg-tint font-semibold",
                  )}
                >
                  {formatTime(slot)}{" "}
                  {inUse && <span className="text-[11px]">In use</span>}
                  {selected && !inUse && <CheckIcon size={13} aria-hidden />}
                </button>
              );
            })}
          </div>
          <p className="border-t border-line px-2.5 pt-2 pb-1 text-[11px] text-muted">
            Times already in your hours are greyed out.
          </p>
        </div>
      )}
    </div>
  );
}
