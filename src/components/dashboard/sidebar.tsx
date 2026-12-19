"use client";

import {
  BookOpenIcon,
  CalendarDotsIcon,
  CaretDownIcon,
  CaretRightIcon,
  CaretUpIcon,
  ChartBarIcon,
  ChatCircleDotsIcon,
  HandshakeIcon,
  HouseIcon,
  ImagesSquareIcon,
  LightningIcon,
  WalletIcon,
  type Icon,
} from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";
import { GuardedLink } from "./guarded-link";

/** Items without an href have no screen in the design. */
type NavItem = { label: string; Icon: Icon; href?: string; badge?: number };

const GROUPS: ReadonlyArray<{ title: string; items: readonly NavItem[] }> = [
  {
    title: "Overview",
    items: [
      { label: "Home", Icon: HouseIcon, href: "/home" },
      { label: "Bookings", Icon: CalendarDotsIcon, href: "/bookings" },
      { label: "Messages", Icon: ChatCircleDotsIcon },
      { label: "Analytics", Icon: ChartBarIcon },
    ],
  },
  {
    title: "Main",
    items: [
      { label: "Brands & Work", Icon: HandshakeIcon, badge: 3 },
      { label: "DM Automation", Icon: LightningIcon },
      { label: "Scheduling Posts", Icon: ImagesSquareIcon },
    ],
  },
  {
    title: "More",
    items: [
      { label: "Wallet & Earnings", Icon: WalletIcon },
      { label: "Learn & Earn", Icon: BookOpenIcon },
    ],
  },
];

const ITEM =
  "flex h-11 w-full items-center gap-2.5 rounded-lg border px-2.5 text-[16px] leading-6 text-primary";
const HEADING = "text-[12px] leading-4 text-tertiary uppercase";
const CARD = "flex shrink-0 items-center gap-2.5 rounded-xl border border-line bg-white px-2.5";
const BADGE =
  "flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-raised text-[11px] font-medium text-white";

function NavEntry({ item, active }: { item: NavItem; active: boolean }) {
  const { label, Icon, href, badge } = item;
  const content = (
    <>
      <Icon size={16} aria-hidden />
      {label}
      {badge && (
        <span className="ml-auto flex size-[18px] items-center justify-center rounded-full bg-danger text-[12px] leading-4 text-white">
          {badge}
        </span>
      )}
    </>
  );
  if (!href) {
    return (
      <span aria-disabled="true" className={cx(ITEM, "border-transparent")}>
        {content}
      </span>
    );
  }
  return (
    <GuardedLink
      href={href}
      aria-current={active ? "page" : undefined}
      className={cx(
        ITEM,
        active ? "border-line bg-white" : "border-transparent transition hover:bg-white/60",
      )}
    >
      {content}
    </GuardedLink>
  );
}

function Brand() {
  return (
    <p className="flex items-center gap-2 text-[16px] leading-6 font-semibold text-primary">
      <span aria-hidden className="size-6 rounded-md bg-ink" />
      Creators.app
    </p>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const isActive = (href?: string) => Boolean(href && pathname.startsWith(href));
  const items = GROUPS.flatMap((group) => group.items);

  return (
    <>
      <header className="flex items-center justify-between border-b border-line bg-tint px-4 py-3 lg:hidden">
        <Brand />
        <nav aria-label="Dashboard" className="flex gap-4 text-[14px] font-medium">
          {items.map(
            ({ label, href }) =>
              href && (
                <GuardedLink
                  key={label}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={isActive(href) ? "text-ink" : "text-tertiary"}
                >
                  {label}
                </GuardedLink>
              ),
          )}
        </nav>
      </header>

      <aside className="sticky top-0 hidden h-screen w-[266px] shrink-0 flex-col gap-5 [scrollbar-width:none] overflow-y-auto border-r border-line bg-tint px-5 py-6 lg:flex">
        <Brand />
        <p className={HEADING}>Your website</p>
        <GuardedLink href="/website" className={cx(CARD, "-mt-1 h-14")}>
          <span aria-hidden className={BADGE}>
            AK
          </span>
          <span className="font-manrope text-[13px] font-medium text-primary">
            creators.app/aanya
          </span>
          <CaretRightIcon size={14} aria-hidden className="ml-auto text-secondary" />
        </GuardedLink>
        <nav aria-label="Dashboard" className="mt-1 flex flex-col gap-5">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className={cx(HEADING, "mb-2 px-2.5")}>{group.title}</h2>
              {group.items.map((item) => (
                <NavEntry key={item.label} item={item} active={isActive(item.href)} />
              ))}
            </div>
          ))}
        </nav>
        <div className={cx(CARD, "mt-auto h-[62px]")}>
          <span aria-hidden className={BADGE}>
            KD
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] text-primary">Karina Dang</span>
            <span className="mt-1 block overflow-hidden text-[12px] whitespace-nowrap text-muted">
              karinadang.design@gmail.com
            </span>
          </span>
          <span aria-hidden className="flex flex-col gap-2 text-secondary">
            <CaretUpIcon size={12} />
            <CaretDownIcon size={12} />
          </span>
        </div>
      </aside>
    </>
  );
}
