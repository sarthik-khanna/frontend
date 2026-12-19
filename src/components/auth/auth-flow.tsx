"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LandingPage } from "@/components/landing/landing-page";
import { Modal } from "@/components/ui/modal";
import { accountExists } from "@/lib/auth";
import { cx } from "@/lib/cx";
import { saveProfile } from "@/lib/profile-store";
import { IdentityStep } from "./identity-step";
import { OtpStep } from "./otp-step";
import { CreateAccountStep, InboxStep, LogInStep, ResetStep } from "./password-steps";
import { ProfileStep } from "./profile-step";

type Step = "email" | "phone" | "login" | "create" | "reset" | "inbox" | "otp" | "profile";

/** The landing page plus the sign-in / sign-up dialog that opens over it. */
export function AuthFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step | null>(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const isIdentity = step === "email" || step === "phone";

  const open = () => setStep("email");
  const toEmail = () => setStep("email");
  const toProfile = () => setStep("profile");
  const emailStep = { email, onBack: toEmail, onEdit: toEmail };

  return (
    <>
      {/* Figma softens the page slightly behind sign-in and strongly behind later steps. */}
      <div className={cx(isIdentity && "blur-[1.5px]", step && !isIdentity && "blur-[6px]")} inert={step !== null}>
        <LandingPage onSignIn={open} onJoin={open} />
      </div>
      {step && (
        <Modal
          key={step === "profile" ? "profile" : "auth"}
          label={step === "profile" ? "Complete your profile" : "Sign in or sign up"}
          onClose={() => setStep(null)}
          scrimClassName={cx("flex p-4", isIdentity ? "bg-white/80" : "bg-white/50")}
          className={cx(
            "m-auto max-w-full border border-line bg-white",
            step === "profile" ? "w-[440px] rounded-2xl shadow-panel" : "w-[560px] rounded-3xl shadow-card",
          )}
        >
          {isIdentity && (
            <IdentityStep
              mode={step}
              onModeChange={setStep}
              defaultEmail={email}
              defaultPhone={phone}
              onEmail={(value) => {
                setEmail(value);
                setStep(accountExists(value) ? "login" : "create");
              }}
              onPhone={(value) => {
                setPhone(value);
                setStep("otp");
              }}
              onSocial={toProfile}
            />
          )}
          {step === "login" && <LogInStep {...emailStep} onForgot={() => setStep("reset")} onDone={toProfile} />}
          {step === "create" && <CreateAccountStep {...emailStep} onDone={toProfile} />}
          {step === "reset" && <ResetStep {...emailStep} onBack={() => setStep("login")} onSend={() => setStep("inbox")} />}
          {step === "inbox" && (
            <InboxStep
              {...emailStep}
              onBack={() => setStep("reset")}
              onLogIn={() => setStep("login")}
              onResend={() => setStep("reset")}
            />
          )}
          {step === "otp" && <OtpStep phone={phone} onBack={() => setStep("phone")} onDone={toProfile} />}
          {step === "profile" && (
            <ProfileStep
              onDone={(profile) => {
                saveProfile(profile);
                router.push("/website");
              }}
            />
          )}
        </Modal>
      )}
    </>
  );
}
