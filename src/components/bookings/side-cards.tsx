import { CaretRightIcon, SparkleIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import type { CallPhase } from "@/lib/bookings";
import { Initial } from "./shared";

const PHASE = {
  upcoming: {
    pill: "Next call",
    when: "in 2h 15m",
    action: "Opens at 3:50 PM",
    hint: "You can join 10 minutes before the call.",
  },
  soon: {
    pill: "Next call",
    when: "in 8 min",
    action: "Join call",
    hint: "Check your camera and mic in the lobby before Kabir joins.",
  },
  live: {
    pill: "Live now",
    when: "Started 2 min ago",
    action: "Join now",
    hint: "Kabir is waiting for you.",
  },
} as const;

export function NextCallCard({ phase }: { phase: CallPhase }) {
  const { pill, when, action, hint } = PHASE[phase];
  return (
    <section
      aria-label="Next call"
      className="flex flex-col gap-3.5 rounded-[14px] bg-ink p-5 text-white"
    >
      <div className="flex items-center justify-between text-on-dark">
        <span className="rounded-full bg-ink-raised px-2.5 py-1 text-[11px] font-medium">
          {pill}
        </span>
        <span className="text-[12px] font-medium">{when}</span>
      </div>
      <div className="flex items-center gap-3">
        <Initial name="Kabir Singh" size={40} dark />
        <div>
          <h2 className="text-[15px] font-semibold">Kabir Singh</h2>
          <p className="mt-1 text-[12px] text-on-dark">Today · 4:00 PM · Video · 30 min</p>
        </div>
      </div>
      {phase === "upcoming" ? (
        <Button disabled className="bg-ink-raised! text-on-dark!">
          {action}
        </Button>
      ) : (
        <Button variant={phase === "live" ? "danger" : "light"}>{action}</Button>
      )}
      <p className="text-[11px] text-muted">{hint}</p>
    </section>
  );
}

export function AgentCard() {
  return (
    <section
      aria-label="AI agent"
      className="flex items-center gap-3 rounded-[14px] border border-line px-4 py-[13px]"
    >
      <SparkleIcon size={18} aria-hidden className="shrink-0" />
      <p className="max-w-[201px] flex-1 text-[13px] font-medium">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </p>
      <span className="ml-auto flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap">
        View all <CaretRightIcon size={12} aria-hidden />
      </span>
    </section>
  );
}
