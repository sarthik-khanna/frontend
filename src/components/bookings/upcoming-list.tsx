import { ClockIcon, DotsThreeIcon, VideoCameraIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import type { CallPhase, UpcomingCall } from "@/lib/bookings";
import { cx } from "@/lib/cx";
import { Initial, KindIcon } from "./shared";

/** Status and action for today's call, by phase. */
function NextCallStatus({ phase }: { phase: CallPhase }) {
  if (phase === "upcoming") {
    return (
      <span className="flex items-center gap-1.5 text-[12px] font-medium text-primary">
        <ClockIcon size={13} aria-hidden />
        Starts in 2h 15m
      </span>
    );
  }
  const live = phase === "live";
  return (
    <>
      <span
        className={cx(
          "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-medium",
          live ? "bg-danger/10 text-danger" : "bg-success/10 text-success",
        )}
      >
        {live ? (
          <span aria-hidden className="size-1.5 rounded-full bg-danger" />
        ) : (
          <ClockIcon size={13} aria-hidden />
        )}
        {live ? "Live" : "Starts in 8 min"}
      </span>
      <Button variant={live ? "danger" : "primary"}>
        <VideoCameraIcon size={15} aria-hidden />
        {live ? "Join now" : "Join"}
      </Button>
    </>
  );
}

function DateTile({ day, date }: Pick<UpcomingCall, "day" | "date">) {
  const isToday = day === "TODAY";
  return (
    <div
      className={cx(
        "flex size-[54px] shrink-0 flex-col items-center gap-0.5 rounded-[10px] py-2",
        isToday ? "bg-ink text-white" : "bg-tint",
      )}
    >
      <span
        className={cx(
          "text-[10px] font-semibold tracking-[0.5px]",
          isToday ? "text-on-dark" : "text-muted",
        )}
      >
        {day}
      </span>
      <span className="text-[18px] font-semibold">{date}</span>
    </div>
  );
}

type UpcomingListProps = {
  calls: readonly UpcomingCall[];
  phase: CallPhase;
  managing: boolean;
  onManage: () => void;
};

export function UpcomingList({ calls, phase, managing, onManage }: UpcomingListProps) {
  if (calls.length === 0) {
    return (
      <p className="rounded-2xl border border-line p-5 text-[13px] text-secondary">
        No upcoming calls.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
      {calls.map((call) => (
        <li key={call.id} className="flex flex-wrap items-center gap-4 px-5 py-[17px]">
          <DateTile day={call.day} date={call.date} />
          <div className="flex min-w-0 flex-1 gap-2">
            <Initial name={call.name} />
            <div>
              <h3 className="text-[14px] font-semibold">{call.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-secondary">
                <KindIcon kind={call.kind} />
                {call.time} · {call.kind} · {call.minutes} min · {call.price}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {call.day === "TODAY" ? (
              <NextCallStatus phase={phase} />
            ) : (
              <Button variant="outline" aria-disabled="true">
                Details
              </Button>
            )}
            <button
              type="button"
              aria-label={`Manage calls, ${call.name}`}
              aria-pressed={managing}
              onClick={onManage}
              className="ml-2.5 text-secondary"
            >
              <DotsThreeIcon size={20} weight="bold" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
