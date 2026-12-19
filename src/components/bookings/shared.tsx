import { ClockIcon, PhoneIcon, VideoCameraIcon } from "@phosphor-icons/react/ssr";
import type { CallKind } from "@/lib/bookings";
import { cx } from "@/lib/cx";

const AVATAR_SIZES = {
  24: "size-6 text-[11px]",
  40: "size-10 text-[15px]",
  48: "size-12 text-[18px]",
} as const;

type InitialProps = { name: string; size?: keyof typeof AVATAR_SIZES; dark?: boolean };

export function Initial({ name, size = 24, dark }: InitialProps) {
  return (
    <span
      aria-hidden
      className={cx(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        AVATAR_SIZES[size],
        dark ? "bg-ink-raised text-white" : "bg-tint text-primary",
      )}
    >
      {name.charAt(0)}
    </span>
  );
}

export function KindIcon({ kind, size = 14 }: { kind: CallKind; size?: number }) {
  const Icon = kind === "Video" ? VideoCameraIcon : PhoneIcon;
  return <Icon size={size} aria-hidden className="shrink-0" />;
}

export function RespondChip({ children }: { children: string }) {
  return (
    <span className="inline-flex h-[22px] items-center gap-1 rounded-full bg-warning-tint px-2.5 text-[11px] font-medium text-warning">
      <ClockIcon size={11} aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeading({ title, count }: { title: string; count: number }) {
  return (
    <h2 className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.6px] text-secondary uppercase">
      {title}
      <span className="rounded-full bg-tint px-2 py-0.5 tracking-normal text-ink">{count}</span>
    </h2>
  );
}
