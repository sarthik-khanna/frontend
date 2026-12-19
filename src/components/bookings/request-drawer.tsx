import { CalendarDotsIcon, WalletIcon, XIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { firstName, type CallRequest } from "@/lib/bookings";
import { Initial, KindIcon, RespondChip } from "./shared";

type DetailProps = { icon: ReactNode; label: string; value: string; note?: string };

function Detail({ icon, label, value, note }: DetailProps) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-tint text-primary">
        {icon}
      </span>
      <div>
        <p className="text-[12px] text-secondary">{label}</p>
        <p className="mt-0.5 text-[14px] font-semibold">{value}</p>
        {note && <p className="mt-1 text-[12px] text-muted">{note}</p>}
      </div>
    </div>
  );
}

type RequestDrawerProps = {
  request: CallRequest;
  onClose: () => void;
  onDecline: () => void;
  onAccept: () => void;
};

export function RequestDrawer({ request, onClose, onDecline, onAccept }: RequestDrawerProps) {
  const first = firstName(request.name);
  return (
    <Modal
      label={`Request from ${request.name}`}
      onClose={onClose}
      scrimClassName="flex justify-end bg-ink/22"
      className="animate-drawer flex min-h-full w-[500px] max-w-full flex-col gap-5 rounded-l-2xl bg-white p-7 shadow-[-8px_0_32px_rgb(0_0_0/0.16)]"
    >
      <header className="flex gap-3 border-b border-line pb-5">
        <Initial name={request.name} size={48} />
        <div className="flex-1">
          <h2 className="text-[19px] font-semibold">{request.name}</h2>
          <p className="mt-0.5 text-[13px] text-secondary">
            {request.handle} · {request.fanSince}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            <span className="inline-flex h-[22px] items-center rounded-full bg-tint px-2.5 text-[11px] font-medium text-primary">
              {request.history}
            </span>
            <RespondChip>{request.respondIn}</RespondChip>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close details"
          onClick={onClose}
          className="self-start text-secondary"
        >
          <XIcon size={20} />
        </button>
      </header>
      <div className="flex flex-col gap-4">
        <Detail
          icon={<KindIcon kind={request.kind} size={16} />}
          label="Call"
          value={`${request.kind} call · ${request.minutes} min`}
        />
        <Detail
          icon={<CalendarDotsIcon size={16} aria-hidden />}
          label="When"
          value={`${request.when} IST`}
          note={
            request.conflict && `${request.conflict} — the first one you accept gets the slot`
          }
        />
        <Detail
          icon={<WalletIcon size={16} aria-hidden />}
          label="Payment"
          value={`${request.price} paid`}
          note={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}
        />
      </div>
      <section className="rounded-xl bg-tint px-4 py-3.5">
        <h3 className="text-[12px] font-semibold text-secondary">Message from {first}</h3>
        <p className="mt-1.5 text-[14px] leading-[21px] text-primary">“{request.message}”</p>
      </section>
      <footer className="mt-auto flex justify-end gap-2.5 border-t border-line pt-4">
        <Button variant="dangerOutline" size="md" onClick={onDecline}>
          Decline
        </Button>
        <Button size="md" onClick={onAccept}>
          Accept
        </Button>
      </footer>
    </Modal>
  );
}
