"use client";

import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { overlaps, suggestBlock, timeSlots, type Day, type TimeBlock } from "@/lib/availability";
import { TimeSelect } from "./time-select";

const MIN_MINUTES = 30;
const LAST_START = 23 * 60;

type AddHoursProps = {
  day: Day;
  blocks: readonly TimeBlock[];
  onAdd: (block: TimeBlock) => void;
  onCancel: () => void;
};

export function AddHours({ day, blocks, onAdd, onCancel }: AddHoursProps) {
  const [draft, setDraft] = useState(() => suggestBlock(blocks));
  const invalid = overlaps(draft, blocks);

  /** Keeps the end after the start when the start moves past it. */
  const setStart = (start: number) =>
    setDraft({ start, end: Math.max(draft.end, start + MIN_MINUTES) });

  return (
    <div role="group" aria-label={`New hours for ${day}`} className="flex flex-wrap items-center gap-2">
      <TimeSelect
        label="Start time"
        value={draft.start}
        slots={timeSlots(0, LAST_START)}
        blocks={blocks}
        onChange={setStart}
      />
      <span aria-hidden className="text-[13px] text-muted">
        –
      </span>
      <TimeSelect
        label="End time"
        value={draft.end}
        slots={timeSlots(draft.start + MIN_MINUTES)}
        blocks={blocks}
        onChange={(end) => setDraft({ ...draft, end })}
      />
      <button
        type="button"
        aria-label="Add these hours"
        disabled={invalid}
        onClick={() => onAdd(draft)}
        className="flex size-[33px] items-center justify-center rounded-lg bg-ink text-white disabled:bg-line disabled:text-disabled"
      >
        <CheckIcon size={14} weight="bold" />
      </button>
      <button
        type="button"
        aria-label="Cancel adding hours"
        onClick={onCancel}
        className="flex size-[33px] items-center justify-center text-secondary"
      >
        <XIcon size={14} />
      </button>
      {invalid && (
        <p role="alert" className="w-full text-[12px] text-danger-text">
          These hours overlap with hours you already have.
        </p>
      )}
    </div>
  );
}
