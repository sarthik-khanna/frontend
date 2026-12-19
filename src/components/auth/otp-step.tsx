"use client";

import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { formatPhone, OTP_LENGTH, otpMatches } from "@/lib/auth";
import { cx } from "@/lib/cx";
import { BackButton, FieldError, StepHeading, SubmitButton } from "./fields";

const RESEND_SECONDS = 30;
const EMPTY: readonly string[] = Array.from({ length: OTP_LENGTH }, () => "");

type OtpStepProps = { phone: string; onBack: () => void; onDone: () => void };

export function OtpStep({ phone, onBack, onDone }: OtpStepProps) {
  const [digits, setDigits] = useState(EMPTY);
  const [wrong, setWrong] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const counting = secondsLeft > 0;

  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(() => setSecondsLeft((left) => left - 1), 1000);
    return () => clearInterval(timer);
  }, [counting]);

  /** Writes one or more digits from the given box, then moves focus on. */
  function fill(index: number, text: string) {
    const typed = text.replace(/\D/g, "").slice(0, OTP_LENGTH - index);
    if (!typed) return;
    setWrong(false);
    setDigits((current) =>
      current.map((digit, i) => (i >= index && i < index + typed.length ? typed[i - index] : digit)),
    );
    inputs.current[Math.min(index + typed.length, OTP_LENGTH - 1)]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent, index: number) {
    if (event.key === "ArrowLeft") inputs.current[index - 1]?.focus();
    if (event.key === "ArrowRight") inputs.current[index + 1]?.focus();
    if (event.key !== "Backspace") return;
    event.preventDefault();
    setWrong(false);
    const target = digits[index] ? index : Math.max(0, index - 1);
    setDigits((current) => current.map((digit, i) => (i === target ? "" : digit)));
    inputs.current[target]?.focus();
  }

  function handlePaste(event: ClipboardEvent, index: number) {
    event.preventDefault();
    fill(index, event.clipboardData.getData("text"));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (otpMatches(digits.join(""))) onDone();
    else setWrong(true);
  }

  function resend() {
    setDigits(EMPTY);
    setWrong(false);
    setSecondsLeft(RESEND_SECONDS);
    inputs.current[0]?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-6 sm:p-12">
      <BackButton onClick={onBack} />
      <StepHeading title="Enter verification code">We sent a 6-digit code to {formatPhone(phone)}.</StepHeading>
      <div className="flex justify-between gap-1" role="group" aria-label="Verification code">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputs.current[index] = element;
            }}
            aria-label={`Digit ${index + 1}`}
            aria-invalid={wrong || undefined}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            autoFocus={index === 0}
            value={digit}
            onFocus={(event) => event.target.select()}
            onChange={(event) => fill(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onPaste={(event) => handlePaste(event, index)}
            className={cx(
              "size-12 rounded-lg border-[1.5px] text-center text-[20px] font-semibold focus:outline-none sm:size-14",
              wrong ? "border-danger-text text-danger-text" : "border-line text-ink focus:border-ink",
            )}
          />
        ))}
      </div>
      {wrong && <FieldError>That code didn’t match. Try again.</FieldError>}
      <p className="text-center text-[12px] leading-4 text-secondary">
        Didn’t get a code?{" "}
        {counting ? (
          <span className="font-medium text-primary">Resend in 00:{String(secondsLeft).padStart(2, "0")}</span>
        ) : (
          <button type="button" onClick={resend} className="font-medium text-primary underline">
            Resend code
          </button>
        )}
      </p>
      <SubmitButton disabled={digits.includes("")}>Verify</SubmitButton>
    </form>
  );
}
