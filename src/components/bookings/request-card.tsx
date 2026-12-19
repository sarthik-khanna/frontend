import { CalendarDotsIcon, CaretRightIcon, ClockIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import type { CallRequest } from "@/lib/bookings";
import { cx } from "@/lib/cx";
import { Initial, KindIcon, RespondChip } from "./shared";

type RequestCardProps = {
  request: CallRequest;
  selected: boolean;
  onView: () => void;
  onDecline: () => void;
  onAccept: () => void;
};

export function RequestCard(props: RequestCardProps) {
  const { request, selected, onView, onDecline, onAccept } = props;
  return (
    <article
      aria-label={`Request from ${request.name}`}
      className={cx(
        "rounded-2xl border bg-white px-5 pt-5 pb-[19px]",
        selected ? "border-ink ring-[0.5px] ring-ink" : "border-line",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Initial name={request.name} />
            <h3 className="text-[15px] font-semibold">{request.name}</h3>
            <span className="ml-3 flex items-center gap-1.5 text-[11px] font-medium text-primary">
              <KindIcon kind={request.kind} />
              {request.kind} · {request.minutes} min
            </span>
          </div>
          <p className="mt-1 pl-8 text-[13px] text-secondary">
            {request.handle} · {request.history}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
          <p className="text-[15px] font-semibold">{request.price}</p>
          <RespondChip>{request.respondIn}</RespondChip>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-primary">
        <CalendarDotsIcon size={15} aria-hidden />
        {request.when}
      </p>
      {request.conflict && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-tint px-2 py-1 text-[11px] font-medium text-primary">
          <ClockIcon size={12} aria-hidden className="shrink-0" />
          {request.conflict} · the first one you accept gets the slot
        </p>
      )}
      <div className="mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={onView}
          className="mr-auto flex items-center gap-1.5 text-[13px] font-medium text-primary"
        >
          View details
          <CaretRightIcon size={12} aria-hidden />
        </button>
        <Button variant="outline" onClick={onDecline}>
          Decline
        </Button>
        <Button onClick={onAccept}>Accept</Button>
      </div>
    </article>
  );
}
