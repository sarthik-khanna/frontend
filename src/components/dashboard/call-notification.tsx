"use client";

import { VideoCameraIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";
import type { CallPhase } from "@/lib/bookings";
import { cx } from "@/lib/cx";

const CONTENT = {
  soon: {
    eyebrow: "Starts in 10 min",
    title: "Your call with Kabir is coming up",
    dismiss: "Remind me in 5 min",
    action: "Open lobby",
  },
  live: {
    eyebrow: "Live now",
    title: "Kabir is waiting — your call has started",
    dismiss: "Dismiss",
    action: "Join now",
  },
} as const;

/** Shown over a dashboard page when a call is about to start or has started. */
export function CallNotification({ phase }: { phase: Exclude<CallPhase, "upcoming"> }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  const { eyebrow, title, dismiss, action } = CONTENT[phase];
  const live = phase === "live";
  const close = () => setOpen(false);

  return (
    <section
      role="alert"
      className="animate-rise fixed top-6 right-4 z-30 w-[360px] max-w-[calc(100vw-32px)] rounded-2xl border border-line bg-white p-4 shadow-[0_8px_24px_rgb(0_0_0/0.16)] lg:right-6"
    >
      <div className="flex gap-3">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-[14px] font-semibold"
        >
          K
        </span>
        <div className="flex-1">
          <p
            className={cx(
              "flex items-center gap-1.5 text-[11px] font-semibold uppercase",
              live ? "text-danger" : "text-secondary",
            )}
          >
            {live && <span aria-hidden className="size-2 rounded-full bg-danger" />}
            {eyebrow}
          </p>
          <h2 className="mt-1 text-[15px] font-semibold">{title}</h2>
          <p className="mt-1 text-[12px] text-secondary">Kabir Singh · Video · 30 min</p>
        </div>
        <button
          type="button"
          aria-label="Close notification"
          onClick={close}
          className="self-start text-secondary"
        >
          <XIcon size={16} />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="outline" onClick={close} className="flex-1">
          {dismiss}
        </Button>
        <Link
          href={`/bookings?call=${phase}`}
          className={cx(buttonClass(live ? "danger" : "primary"), "flex-1")}
        >
          <VideoCameraIcon size={15} aria-hidden />
          {action}
        </Link>
      </div>
    </section>
  );
}
