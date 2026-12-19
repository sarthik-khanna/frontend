"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { isStrongPassword, passwordMatches } from "@/lib/auth";
import { BackButton, EmailPill, FieldError, PasswordField, StepHeading, SubmitButton } from "./fields";

type StepProps = { email: string; onBack: () => void; onEdit: () => void };

const STEP_CLASS = "flex flex-col gap-6 p-6 sm:p-12";

function EmailStepHeader({ email, onBack, onEdit, title, children }: StepProps & { title: string; children: ReactNode }) {
  return (
    <>
      <BackButton onClick={onBack} />
      <EmailPill email={email} onEdit={onEdit} />
      <StepHeading title={title}>{children}</StepHeading>
    </>
  );
}

export function LogInStep({ onForgot, onDone, ...step }: StepProps & { onForgot: () => void; onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [wrong, setWrong] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (passwordMatches(step.email, password)) onDone();
    else setWrong(true);
  }

  return (
    <form onSubmit={handleSubmit} className={STEP_CLASS}>
      <EmailStepHeader {...step} title="Enter your password">Welcome back! Enter your password to continue.</EmailStepHeader>
      <div className="flex flex-col gap-2">
        <PasswordField
          aria-label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          autoFocus
          value={password}
          invalid={wrong}
          aria-describedby={wrong ? "login-error" : undefined}
          onChange={(event) => {
            setWrong(false);
            setPassword(event.target.value);
          }}
        />
        {wrong && <FieldError id="login-error">Incorrect password. Try again or reset it.</FieldError>}
        <button type="button" onClick={onForgot} className="self-end text-[16px] leading-6 font-semibold">
          Forgot password?
        </button>
      </div>
      <SubmitButton disabled={password === ""}>Log In</SubmitButton>
    </form>
  );
}

export function CreateAccountStep({ onDone, ...step }: StepProps & { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const strong = isStrongPassword(password);
  const weak = touched && password !== "" && !strong;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (strong) onDone();
  }

  return (
    <form onSubmit={handleSubmit} className={STEP_CLASS}>
      <EmailStepHeader {...step} title="Create a password">You’re creating a new Creators.app account.</EmailStepHeader>
      <div className="flex flex-col gap-3">
        <PasswordField
          aria-label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          autoFocus
          value={password}
          invalid={weak}
          aria-describedby="password-help"
          onBlur={() => setTouched(true)}
          onChange={(event) => setPassword(event.target.value)}
        />
        {weak ? (
          <FieldError id="password-help">
            Password must be 8+ characters and include a letter, a number, and a symbol.
          </FieldError>
        ) : (
          <p id="password-help" className="type-inter text-[12px] text-secondary">
            Use 8+ characters with a mix of letters, numbers &amp; symbols.
          </p>
        )}
      </div>
      <SubmitButton disabled={!strong}>Create Account</SubmitButton>
    </form>
  );
}

export function ResetStep({ onSend, ...step }: StepProps & { onSend: () => void }) {
  return (
    <form
      className={STEP_CLASS}
      onSubmit={(event) => {
        event.preventDefault();
        onSend();
      }}
    >
      <EmailStepHeader {...step} title="Reset your password">We’ll send a reset link to the email above.</EmailStepHeader>
      <SubmitButton>Send Reset Link</SubmitButton>
    </form>
  );
}

export function InboxStep({ onLogIn, onResend, ...step }: StepProps & { onLogIn: () => void; onResend: () => void }) {
  return (
    <form
      className={STEP_CLASS}
      onSubmit={(event) => {
        event.preventDefault();
        onLogIn();
      }}
    >
      <EmailStepHeader {...step} title="Check your inbox">We’ve sent a password reset link to {step.email}.</EmailStepHeader>
      <SubmitButton>Back to Log In</SubmitButton>
      <p className="text-[13px] leading-4 text-secondary">
        Didn’t get it?{" "}
        <button type="button" onClick={onResend} className="hover:underline">
          Resend link
        </button>
      </p>
    </form>
  );
}
