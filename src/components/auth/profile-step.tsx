"use client";

import { PlusIcon, UserIcon } from "@phosphor-icons/react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { isUsernameTaken, normaliseUsername, photoError, suggestUsernames } from "@/lib/auth";
import { cx } from "@/lib/cx";
import type { Profile } from "@/lib/profile-store";
import { CropPhoto, UploadFailed } from "./crop-photo";
import { FieldError, TextField } from "./fields";

type Overlay = { kind: "crop"; src: string } | { kind: "failed" } | null;

type AvatarPickerProps = { photo: string | null; error: string | null; onPick: () => void };

function AvatarPicker({ photo, error, onPick }: AvatarPickerProps) {
  if (photo) {
    return (
      <div className="flex flex-col items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- cropped data URL */}
        <img src={photo} alt="Your profile" className="size-[90px] rounded-full object-cover" />
        <button type="button" onClick={onPick} className="text-[14px] font-medium text-secondary underline underline-offset-2">
          Replace Photo
        </button>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-6">
      <button type="button" onClick={onPick} aria-label="Add a profile photo" className="relative">
        <span
          className={cx(
            "flex size-[90px] items-center justify-center rounded-full border-[1.5px] bg-[#d9d9d9]",
            error ? "border-danger-text" : "border-transparent",
          )}
        >
          <UserIcon size={44} className="text-[#7d7d7d]" aria-hidden />
        </span>
        <span className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-primary text-white">
          <PlusIcon size={10} weight="bold" aria-hidden />
        </span>
      </button>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}

const LABEL_CLASS = "flex flex-col gap-1.5 text-[13px] font-medium text-secondary";

export function ProfileStep({ onDone }: { onDone: (profile: Profile) => void }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [taken, setTaken] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const filled = [firstName, lastName, username].every((value) => value.trim() !== "");

  const pickPhoto = () => fileInput.current?.click();

  function closeOverlay() {
    if (overlay?.kind === "crop") URL.revokeObjectURL(overlay.src);
    setOverlay(null);
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const problem = photoError(file);
    setError(problem);
    if (!problem) setOverlay({ kind: "crop", src: URL.createObjectURL(file) });
  }

  function changeUsername(value: string) {
    setTaken(false);
    setUsername(normaliseUsername(value));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isUsernameTaken(username)) setTaken(true);
    else if (!photo) setError("A profile photo is required");
    else onDone({ firstName: firstName.trim(), lastName: lastName.trim(), username });
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="type-inter flex flex-col gap-6 px-6 py-12 sm:px-10">
        <h2 className="text-center text-[28px] font-bold text-primary">Complete your profile</h2>
        <p className="text-center text-[14px] text-secondary">This is how fans will see you.</p>
        <input ref={fileInput} type="file" accept="image/png,image/jpeg" hidden onChange={handleFile} data-testid="photo-input" />
        <AvatarPicker photo={photo} error={error} onPick={pickPhoto} />
        <div className="grid grid-cols-2 gap-3">
          <label className={LABEL_CLASS}>
            First Name
            <TextField className="font-normal text-primary" placeholder="First name" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} />
          </label>
          <label className={LABEL_CLASS}>
            Last Name
            <TextField className="font-normal text-primary" placeholder="Last name" autoComplete="family-name" value={lastName} onChange={(event) => setLastName(event.target.value)} />
          </label>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={LABEL_CLASS}>
            Username
            <TextField
              className="font-normal text-primary"
              placeholder="Choose a username"
              autoCapitalize="none"
              value={username}
              invalid={taken}
              aria-describedby={taken ? "username-error" : undefined}
              onChange={(event) => changeUsername(event.target.value)}
            />
          </label>
          {taken && (
            <>
              <FieldError id="username-error">This username is already taken.</FieldError>
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-tertiary">
                Try:
                {suggestUsernames(firstName, lastName).map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => changeUsername(suggestion)} className="rounded-full bg-sand px-2.5 py-1 text-ink hover:bg-line">
                    {suggestion}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        <p className="text-center text-[12px] text-tertiary">creators.app/{username || "username"}</p>
        <button
          type="submit"
          disabled={!filled}
          className={cx(
            "h-12 w-full rounded-lg text-[16px] font-medium text-white transition",
            "disabled:bg-[#e5e4e8] disabled:text-disabled",
            photo ? "bg-accent" : "bg-ink",
            error && !photo && "opacity-50",
          )}
        >
          Continue
        </button>
      </form>
      {overlay?.kind === "crop" && (
        <CropPhoto
          src={overlay.src}
          onCancel={closeOverlay}
          onError={() => {
            closeOverlay();
            setOverlay({ kind: "failed" });
          }}
          onSave={(dataUrl) => {
            setPhoto(dataUrl);
            closeOverlay();
          }}
        />
      )}
      {overlay?.kind === "failed" && (
        <UploadFailed
          onCancel={closeOverlay}
          onRetry={() => {
            closeOverlay();
            pickPhoto();
          }}
        />
      )}
    </>
  );
}
