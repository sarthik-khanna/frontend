"use client";

import { CalendarDotsIcon, CaretRightIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";
import { Toast } from "@/components/ui/toast";
import {
  firstName,
  mergeUpcoming,
  REQUESTS,
  UPCOMING,
  type CallPhase,
  type CallRequest,
} from "@/lib/bookings";
import { DeclineModal } from "./decline-modal";
import { RequestCard } from "./request-card";
import { RequestDrawer } from "./request-drawer";
import { SectionHeading } from "./shared";
import { AgentCard, NextCallCard } from "./side-cards";
import { StatsRow, SummaryCards } from "./stats";
import { UpcomingList } from "./upcoming-list";

const TOAST_MS = 8000;

type Panel = { kind: "details" | "decline"; request: CallRequest } | null;
type Decisions = Readonly<{
  declined: readonly string[];
  accepted: readonly CallRequest[];
  /** Ids of cancelled calls. */
  cancelled: readonly string[];
}>;
type Notice = { message: string; undo: Decisions } | null;

const NO_DECISIONS: Decisions = { declined: [], accepted: [], cancelled: [] };

export function BookingsDashboard({ phase }: { phase: CallPhase }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [decisions, setDecisions] = useState(NO_DECISIONS);
  const [notice, setNotice] = useState<Notice>(null);
  const [managing, setManaging] = useState(false);

  const answered = [...decisions.declined, ...decisions.accepted.map(({ id }) => id)];
  const requests = REQUESTS.filter(({ id }) => !answered.includes(id));
  const upcoming = mergeUpcoming(UPCOMING, decisions.accepted).filter(
    ({ id }) => !decisions.cancelled.includes(id),
  );
  const hasCallToday = upcoming.some(({ day }) => day === "TODAY");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  /** Applies a decision and offers to put the previous state back. */
  function decide(next: Partial<Decisions>, message: string) {
    setDecisions({ ...decisions, ...next });
    setNotice({ message, undo: decisions });
    setPanel(null);
  }

  function accept(request: CallRequest) {
    const accepted = [...decisions.accepted, request];
    decide({ accepted }, `Request accepted · ${firstName(request.name)} is booked`);
  }

  function decline(request: CallRequest) {
    const declined = [...decisions.declined, request.id];
    const message = `Request declined · ${firstName(request.name)} is refunded ${request.price}`;
    decide({ declined }, message);
  }

  function cancelAll() {
    const cancelled = [...decisions.cancelled, ...upcoming.map(({ id }) => id)];
    decide({ cancelled }, "Upcoming calls cancelled · Everyone is refunded");
  }

  return (
    <div className="mx-auto max-w-[1174px] px-4 pt-8 pb-24 lg:pr-10 lg:pl-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold">Bookings</h1>
          <p className="mt-1.5 text-[14px] text-secondary">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <Link href="/bookings/availability" className={buttonClass("outline", "md")}>
          <CalendarDotsIcon size={16} aria-hidden />
          Manage availability &amp; Pricing
        </Link>
      </header>

      {!managing && (
        <div className="mt-8">
          <StatsRow />
        </div>
      )}

      <div className="mt-8 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <p className="flex items-center justify-end gap-1.5 text-[14px] font-medium text-primary">
            Past calls <CaretRightIcon size={13} aria-hidden />
          </p>
          <div className="mt-6 mb-3 flex flex-wrap items-center justify-between gap-2">
            <SectionHeading title="Needs your response" count={requests.length} />
            <p className="text-[12px] text-muted">
              Unanswered requests expire after 48h, or 2h before the call
            </p>
          </div>
          <div className="flex flex-col gap-3.5">
            {requests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                selected={panel?.kind === "details" && panel.request.id === request.id}
                onView={() => setPanel({ kind: "details", request })}
                onDecline={() => setPanel({ kind: "decline", request })}
                onAccept={() => accept(request)}
              />
            ))}
            {requests.length === 0 && (
              <p className="rounded-2xl border border-line p-5 text-[13px] text-secondary">
                You’re all caught up. New requests will show here.
              </p>
            )}
          </div>
          <div className="mt-6 mb-3">
            <SectionHeading title="Upcoming" count={upcoming.length} />
          </div>
          <UpcomingList
            calls={upcoming}
            phase={phase}
            managing={managing}
            onManage={() => setManaging(!managing)}
          />
          {managing && upcoming.length > 0 && (
            <div className="mt-12 flex justify-center">
              <Button variant="danger" onClick={cancelAll} className="h-12 px-[22px]">
                Cancel all upcoming calls
              </Button>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4">
          {decisions.declined.length > 0 && <SummaryCards />}
          {hasCallToday && <NextCallCard phase={phase} />}
          <AgentCard />
        </div>
      </div>

      {panel?.kind === "details" && (
        <RequestDrawer
          request={panel.request}
          onClose={() => setPanel(null)}
          onDecline={() => setPanel({ kind: "decline", request: panel.request })}
          onAccept={() => accept(panel.request)}
        />
      )}
      {panel?.kind === "decline" && (
        <DeclineModal
          request={panel.request}
          onClose={() => setPanel(null)}
          onConfirm={() => decline(panel.request)}
        />
      )}
      {notice && (
        <Toast
          message={notice.message}
          onUndo={() => {
            setDecisions(notice.undo);
            setNotice(null);
          }}
        />
      )}
    </div>
  );
}
