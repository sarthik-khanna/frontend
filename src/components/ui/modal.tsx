"use client";

import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), textarea, select, [tabindex="0"]';

type ModalProps = {
  label: string;
  onClose: () => void;
  children: ReactNode;
  /** Classes for the panel itself. */
  className?: string;
  /** Classes for the scrim, including how it positions the panel. */
  scrimClassName?: string;
};

/** Dialog shell: scrim, Escape and click-outside to close, focus kept inside. */
export function Modal({ label, onClose, children, className, scrimClassName }: ModalProps) {
  const panel = useRef<HTMLDivElement>(null);

  // Read during the first render, before autoFocus moves focus into the dialog.
  const [opener] = useState(() => (typeof document === "undefined" ? null : document.activeElement));

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    // With stacked dialogs only the top one reacts.
    if ([...document.querySelectorAll('[role="dialog"]')].at(-1) !== panel.current) return;
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panel.current) return;
    const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const first = items[0];
    const last = items.at(-1);
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panel.current)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first?.focus();
    }
  });

  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus();
    document.body.style.overflow = "hidden";
    // Fills the space the scrollbar leaves, so the page behind does not shift.
    // A stacked dialog finds it hidden already and keeps the first one's padding.
    if (overflow !== "hidden") document.body.style.paddingRight = `${scrollbar}px`;
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [opener]);

  return (
    <div
      className={cx(
        "animate-fade fixed inset-0 z-50 overflow-y-auto",
        scrimClassName ?? "flex bg-ink/45 p-4",
      )}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cx("outline-none", className)}
      >
        {children}
      </div>
    </div>
  );
}
