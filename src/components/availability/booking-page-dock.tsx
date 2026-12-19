"use client";

import { ArrowUpRightIcon, GlobeIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { GuardedLink } from "@/components/dashboard/guarded-link";
import { buttonClass } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const LINK = "creator.link/aisha";
const LABELS = { idle: "Copy", copied: "Copied", failed: "Couldn’t copy" } as const;

export function BookingPageDock() {
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://${LINK}`);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="shadow-float fixed right-4 bottom-6 z-20 flex h-[54px] items-center gap-3 rounded-full border border-line bg-white pr-2 pl-4 lg:right-6">
      <GlobeIcon size={18} aria-hidden />
      <p>
        <span className="block text-[11px] text-secondary">Your booking page</span>
        <span className="mt-0.5 block text-[13px] font-semibold">{LINK}</span>
      </p>
      <button
        type="button"
        aria-live="polite"
        onClick={copy}
        className="px-2 text-[13px] font-medium"
      >
        {LABELS[status]}
      </button>
      <GuardedLink href="/website" className={cx(buttonClass(), "rounded-full!")}>
        Open
        <ArrowUpRightIcon size={13} aria-hidden />
      </GuardedLink>
    </div>
  );
}
