"use client";

import { AppleLogoIcon, DeviceMobileIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { formatPhone, isValidEmail, phoneDigits } from "@/lib/auth";
import { GoogleMark } from "./brand-icons";
import { FieldError, SubmitButton, TextField } from "./fields";

export type IdentityMode = "email" | "phone";

type IdentityStepProps = {
  mode: IdentityMode;
  onModeChange: (mode: IdentityMode) => void;
  defaultEmail: string;
  defaultPhone: string;
  onEmail: (email: string) => void;
  onPhone: (phone: string) => void;
  onSocial: () => void;
};

const COPY = {
  email: { label: "Email", swap: "Use Mobile Number", SwapIcon: DeviceMobileIcon, submit: "Continue with Email", placeholder: "you@email.com" },
  phone: { label: "Mobile number", swap: "Use Email", SwapIcon: EnvelopeSimpleIcon, submit: "Send Code", placeholder: "+91 00000 00000" },
} as const;

const SOCIAL_CLASS =
  "flex h-[42px] w-full items-center justify-center gap-2.5 rounded-xl border border-line bg-sand-soft text-[16px] leading-6 font-semibold text-primary transition hover:bg-sand";

export function IdentityStep(props: IdentityStepProps) {
  const { mode, onModeChange, onEmail, onPhone, onSocial } = props;
  const [email, setEmail] = useState(props.defaultEmail);
  const [phone, setPhone] = useState(props.defaultPhone);
  const [invalid, setInvalid] = useState(false);
  const isEmail = mode === "email";
  const { label, swap, SwapIcon, submit, placeholder } = COPY[mode];

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isEmail) onPhone(phone);
    else if (isValidEmail(email)) onEmail(email.trim());
    else setInvalid(true);
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 px-6 pt-12 pb-8 sm:px-12">
        <div className="checker mx-auto size-[72px] rounded-full" aria-hidden />
        <div className="text-center">
          <h2 className="text-[20px] leading-7 font-semibold text-primary">Welcome to Creators.app</h2>
          <p className="mt-1 text-[16px] leading-6 text-secondary">Please sign in or sign up below.</p>
        </div>
        <div className="flex items-center justify-between text-[16px] leading-6 font-semibold">
          <label htmlFor="identity" className="text-primary">{label}</label>
          <button
            type="button"
            onClick={() => {
              setInvalid(false);
              onModeChange(isEmail ? "phone" : "email");
            }}
            className="flex items-center gap-2 text-secondary"
          >
            <SwapIcon size={16} aria-hidden />
            {swap}
          </button>
        </div>
        <TextField
          key={mode}
          id="identity"
          type={isEmail ? "email" : "tel"}
          autoComplete={isEmail ? "email" : "tel"}
          autoFocus
          placeholder={placeholder}
          value={isEmail ? email : formatPhone(phone)}
          invalid={invalid}
          aria-describedby={invalid ? "identity-error" : undefined}
          onChange={(event) => {
            setInvalid(false);
            if (isEmail) setEmail(event.target.value);
            else setPhone(phoneDigits(event.target.value));
          }}
        />
        {invalid && <FieldError id="identity-error">Please enter a valid email address.</FieldError>}
        <SubmitButton disabled={isEmail ? email.trim() === "" : phone.length < 10}>{submit}</SubmitButton>
      </form>
      {isEmail && (
        <div className="flex flex-col gap-3 border-t border-[#f0eeeb] px-6 pt-8 pb-12 sm:px-12">
          <button type="button" onClick={onSocial} className={SOCIAL_CLASS}>
            <GoogleMark />
            Sign in with Google
          </button>
          <button type="button" onClick={onSocial} className={SOCIAL_CLASS}>
            <AppleLogoIcon size={20} weight="fill" color="#000" aria-hidden />
            Sign in with Apple
          </button>
        </div>
      )}
    </>
  );
}
