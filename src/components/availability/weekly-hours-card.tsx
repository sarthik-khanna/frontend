"use client";

import { PlusIcon, ShieldCheckIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  addBlock,
  copyHours,
  DAYS,
  formatBlock,
  removeBlock,
  toggleDay,
  type Day,
  type WeeklyHours,
} from "@/lib/availability";
import { cx } from "@/lib/cx";
import { AddHours } from "./add-hours";
import { CopyHours } from "./copy-hours";

type BlockChipProps = { label: string; day: Day; onRemove: () => void };

/** The remove button shows on hover or focus, and always on touch screens. */
function BlockChip({ label, day, onRemove }: BlockChipProps) {
  return (
    <span className="group relative flex h-[33px] items-center rounded-lg border border-line-strong px-3 text-[13px] font-medium whitespace-nowrap">
      {label}
      <button
        type="button"
        aria-label={`Remove ${label} from ${day}`}
        onClick={onRemove}
        className="absolute -top-2 -right-2 flex size-[18px] items-center justify-center rounded-full bg-ink text-white opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
      >
        <XIcon size={10} weight="bold" />
      </button>
    </span>
  );
}

type Editor = { day: Day; kind: "add" | "copy" } | null;

type DayRowProps = {
  day: Day;
  hours: WeeklyHours;
  editor: Editor;
  onEdit: (editor: Editor) => void;
  onChange: (hours: WeeklyHours) => void;
};

function DayBlocks({ day, hours, editor, onEdit, onChange }: DayRowProps) {
  const { blocks } = hours[day];
  return (
    <div className="flex flex-1 flex-wrap items-center gap-2">
      {blocks.map((block) => (
        <BlockChip
          key={block.start}
          day={day}
          label={formatBlock(block)}
          onRemove={() => onChange(removeBlock(hours, day, block))}
        />
      ))}
      {editor?.kind === "add" && editor.day === day ? (
        <AddHours
          day={day}
          blocks={blocks}
          onAdd={(added) => onChange(addBlock(hours, day, added))}
          onCancel={() => onEdit(null)}
        />
      ) : (
        <button
          type="button"
          aria-label={`Add hours to ${day}`}
          onClick={() => onEdit({ day, kind: "add" })}
          className="flex size-[33px] items-center justify-center rounded-lg text-secondary hover:bg-tint"
        >
          <PlusIcon size={14} />
        </button>
      )}
    </div>
  );
}

function DayRow(props: DayRowProps) {
  const { day, hours, editor, onEdit, onChange } = props;
  const { enabled } = hours[day];
  const copying = editor?.kind === "copy" && editor.day === day;

  return (
    <li
      className={cx(
        "flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line py-3 last:border-b-0",
        enabled ? "min-h-[58px]" : "min-h-[47px]",
      )}
    >
      <div className="flex w-[137px] items-center gap-4">
        <Checkbox checked={enabled} label={day} onChange={() => onChange(toggleDay(hours, day))} />
        <span className={cx("text-[14px] font-semibold", !enabled && "text-disabled")}>{day}</span>
      </div>
      {enabled ? (
        <DayBlocks {...props} />
      ) : (
        <span className="text-[13px] text-disabled">Unavailable</span>
      )}
      {enabled && (
        <div className="relative">
          <button
            type="button"
            aria-label={`Copy ${day}’s hours`}
            aria-expanded={copying}
            onClick={() => onEdit({ day, kind: "copy" })}
            className="text-[12px] font-medium text-muted hover:text-ink"
          >
            Copy
          </button>
          {copying && (
            <CopyHours
              from={day}
              hours={hours}
              onCopy={(days) => onChange(copyHours(hours, day, days))}
              onClose={() => onEdit(null)}
            />
          )}
        </div>
      )}
    </li>
  );
}

type WeeklyHoursCardProps = { hours: WeeklyHours; onChange: (hours: WeeklyHours) => void };

export function WeeklyHoursCard({ hours, onChange }: WeeklyHoursCardProps) {
  const [editor, setEditor] = useState<Editor>(null);

  return (
    <section
      aria-label="Weekly hours"
      className="rounded-2xl border border-line bg-white p-4 sm:p-6"
    >
      <h2 className="text-[16px] font-semibold">Weekly hours</h2>
      <p className="mt-1.5 text-[13px] leading-[18px] text-secondary">
        Set when you’re free. Fans and brands book from these hours — you approve every request.
        Brand calls follow your AI agent’s hours while it’s on.
      </p>
      <ul className="mt-3">
        {DAYS.map((day) => (
          <DayRow
            key={day}
            day={day}
            hours={hours}
            editor={editor}
            onEdit={setEditor}
            onChange={(next) => {
              onChange(next);
              setEditor(null);
            }}
          />
        ))}
      </ul>
      <p className="mt-3 flex gap-2.5 rounded-[10px] bg-tint px-3.5 py-3 text-[12px] leading-[18px] text-secondary">
        <ShieldCheckIcon size={16} aria-hidden className="mt-px shrink-0" />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every
        request needs your approval, and unanswered requests expire after 48h or 2h before the
        call.
      </p>
    </section>
  );
}
