"use client";

import { ArrowLeftIcon, EyeIcon, EyeSlashIcon, WarningIcon } from "@phosphor-icons/react";
import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "@/lib/cx";

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="type-inter flex items-center gap-1.5 text-[12px] text-danger-text">
      <WarningIcon size={14} aria-hidden className="shrink-0 text-primary" />
      <span>{children}</span>
    </p>
  );
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; trailing?: ReactNode };

export function TextField({ invalid, trailing, className, ...props }: TextFieldProps) {
  return (
    <div className="relative">
      <input
        aria-invalid={invalid || undefined}
        className={cx(
          "h-14 w-full rounded-lg border-[1.5px] bg-white px-4 text-[16px] leading-6 placeholder:text-tertiary",
          "focus:outline-none",
          invalid ? "border-danger-text" : "border-line focus:border-ink",
          Boolean(trailing) && "pr-12",
          className,
        )}
        {...props}
      />
      {trailing && <div className="absolute inset-y-0 right-4 flex items-center">{trailing}</div>}
    </div>
  );
}

export function PasswordField(props: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeSlashIcon : EyeIcon;
  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      trailing={
        <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>
          <Icon size={20} className="text-primary" />
        </button>
      }
    />
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" aria-label="Back" onClick={onClick} className="block size-4 text-secondary">
      <ArrowLeftIcon size={16} />
    </button>
  );
}

/** The filled bar that repeats the email with an Edit link. */
export function EmailPill({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-sand px-4 text-[16px] leading-6">
      <span className="truncate text-primary">{email}</span>
      <button type="button" onClick={onEdit} className="font-semibold">
        Edit
      </button>
    </div>
  );
}

export function StepHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[18px] leading-7 font-medium text-primary">{title}</h2>
      <p className="mt-1 text-[16px] leading-6 text-secondary">{children}</p>
    </div>
  );
}

/** Primary auth button with the design's flat grey disabled state. */
export function SubmitButton({ disabled, children }: { disabled?: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="h-12 w-full rounded-lg bg-ink text-[16px] font-semibold text-white transition hover:bg-ink-raised disabled:bg-[#e5e4e8] disabled:text-disabled"
    >
      {children}
    </button>
  );
}
