import type { Icon } from "@phosphor-icons/react";
import {
  BellIcon,
  BroadcastIcon,
  CalendarDotsIcon,
  TrendUpIcon,
  WalletIcon,
} from "@phosphor-icons/react/ssr";

const STATS = ["Total live streams", "Total video calls", "Total audio calls", "Total bookings"];

export function StatsRow() {
  return (
    <div className="grid gap-4 border-b border-[#ededed] pb-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
      {STATS.map((label) => (
        <div
          key={label}
          className="flex h-[134px] flex-col gap-5 rounded-[7px] border border-[#ededed] bg-white p-2.5"
        >
          <div className="flex h-16 gap-[5px] rounded bg-[#f5f5f5] p-1.5">
            <span
              aria-hidden
              className="flex size-[18px] shrink-0 items-center justify-center rounded-[3px] bg-[#e5d9f2] text-[#7a3fb0]"
            >
              <BroadcastIcon size={14} />
            </span>
            <div>
              <p className="text-[15px] leading-[21px] text-[#757575]">{label}</p>
              <p className="mt-1 text-[18px] leading-5 font-semibold text-black">1,000</p>
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-[16px] leading-[22px] text-[#757575]">
            <TrendUpIcon size={16} aria-hidden className="text-[#393]" />
            <span>
              <span className="font-medium text-[#393]">+12</span> from last week
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

type SummaryCardProps = {
  Icon: Icon;
  label: string;
  value: string;
  note: string;
  className?: string;
};

function SummaryCard({ Icon, label, value, note, className = "p-3.5" }: SummaryCardProps) {
  return (
    <div className={`rounded-[14px] border border-line ${className}`}>
      <p className="flex items-center gap-2 text-[13px] font-medium text-secondary">
        <Icon size={16} aria-hidden className="shrink-0 text-primary" />
        {label}
      </p>
      <p className="mt-2 text-[24px] font-semibold">{value}</p>
      <p className="mt-2 text-[12px] text-muted">{note}</p>
    </div>
  );
}

/** Summary cards that join the side column once a request has been declined. */
export function SummaryCards() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <SummaryCard
          Icon={BellIcon}
          label="Needs your response"
          value="03"
          note="2 from fans · 2 from brands"
        />
        <SummaryCard
          Icon={CalendarDotsIcon}
          label="Upcoming this week"
          value="05"
          note="Next: Today, 4:00 PM"
        />
      </div>
      <SummaryCard
        Icon={WalletIcon}
        label="Earned from calls · Oct"
        value="₹24,300"
        note="+18% vs September"
        className="p-5"
      />
    </>
  );
}
