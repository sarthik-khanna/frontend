import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

const VARIANTS = {
  primary: "bg-ink text-white hover:bg-ink-raised",
  accent: "bg-accent text-white hover:brightness-110",
  danger: "bg-danger text-white hover:brightness-95",
  dangerOutline: "border border-danger bg-white text-danger hover:bg-danger/5",
  outline: "border border-line bg-white text-ink hover:bg-tint",
  light: "bg-white text-ink hover:bg-tint",
} as const;

const SIZES = {
  /** Dashboard buttons inside cards. */
  sm: "rounded-[10px] px-3.5 py-2 text-[13px]",
  /** Page headers and modal footers. */
  md: "rounded-[10px] px-[18px] py-[11px] text-[14px]",
  /** Full-width auth buttons. */
  lg: "h-12 w-full rounded-lg px-6 text-[16px]",
} as const;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
};

export function buttonClass(
  variant: keyof typeof VARIANTS = "primary",
  size: keyof typeof SIZES = "sm",
): string {
  return cx(
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition",
    SIZES[size],
    VARIANTS[variant],
  );
}

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cx(buttonClass(variant, size), className)} {...props} />;
}
