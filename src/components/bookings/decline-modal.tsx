"use client";

import { WalletIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Modal } from "@/components/ui/modal";
import { firstName, type CallRequest } from "@/lib/bookings";
import { cx } from "@/lib/cx";

const REASONS = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];
const MAX_MESSAGE = 300;

type DeclineModalProps = { request: CallRequest; onClose: () => void; onConfirm: () => void };

export function DeclineModal({ request, onClose, onConfirm }: DeclineModalProps) {
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = firstName(request.name);
  const title = `Decline ${first}’s request?`;
  const linkLabel = `Send my booking link so ${first} can pick another time`;

  return (
    <Modal
      label={title}
      onClose={onClose}
      className="m-auto flex w-[560px] max-w-full flex-col gap-[18px] rounded-[18px] bg-white p-7 shadow-float"
    >
      <header className="flex justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-semibold">{title}</h2>
          <p className="mt-1 text-[13px] text-secondary">
            {request.shortWhen} · {request.kind} · {request.minutes} min · {request.price}
          </p>
        </div>
        <button type="button" aria-label="Close" onClick={onClose} className="text-secondary">
          <XIcon size={18} />
        </button>
      </header>

      <fieldset>
        <legend className="text-[13px] font-semibold">Reason</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {REASONS.map((option) => (
            <label
              key={option}
              className={cx(
                "cursor-pointer rounded-full border px-3.5 py-[7px] text-[12.5px] font-medium",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
                option === reason ? "border-ink bg-ink text-white" : "border-line bg-white",
              )}
            >
              <input
                type="radio"
                name="reason"
                className="sr-only"
                checked={option === reason}
                onChange={() => setReason(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="decline-message" className="text-[13px] font-semibold">
          Message for {first} <span className="font-normal text-muted">(optional)</span>
        </label>
        <p className="mt-1.5 text-[12px] text-secondary">
          {first} will see this. A short note on why helps.
        </p>
        <div className="relative mt-2">
          <textarea
            id="decline-message"
            autoFocus
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
            className="block h-[90px] w-full resize-none rounded-[10px] border-[1.5px] border-line px-4 pt-3 pb-6 text-[14px] leading-[21px] placeholder:text-muted focus:border-ink focus:outline-none"
          />
          <span className="absolute right-3.5 bottom-2 bg-white text-[11px] text-muted">
            {message.length} / {MAX_MESSAGE}
          </span>
        </div>
      </div>

      <div className="flex gap-2.5">
        <Checkbox
          size={18}
          checked={sendLink}
          onChange={() => setSendLink(!sendLink)}
          label={linkLabel}
        />
        <div>
          <p className="text-[13.5px] font-semibold">{linkLabel}</p>
          <p className="mt-0.5 text-[12px] text-secondary">
            They’ll see your open times for the next 30 days.
          </p>
        </div>
      </div>

      <p className="flex items-center gap-2 rounded-[10px] bg-tint px-3.5 py-2.5 text-[12px] text-primary">
        <WalletIcon size={15} aria-hidden className="shrink-0" />
        {first} gets their {request.price} back automatically. The slot opens up for
        others.
      </p>

      <footer className="flex justify-end gap-2.5">
        <Button variant="outline" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" size="md" onClick={onConfirm}>
          Decline request
        </Button>
      </footer>
    </Modal>
  );
}
