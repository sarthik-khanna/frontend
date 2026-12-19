"use client";

import { ArrowLeftIcon, GlobeIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GuardedLink } from "@/components/dashboard/guarded-link";
import { useUnsavedChanges } from "@/components/dashboard/navigation-guard";
import { Button } from "@/components/ui/button";
import { Toast } from "@/components/ui/toast";
import { DAYS, DEFAULT_HOURS, sameHours, type WeeklyHours } from "@/lib/availability";
import { addPeriod, DEFAULT_UNAVAILABLE, type UnavailablePeriod } from "@/lib/unavailable";
import { AddDaysModal } from "./add-days-modal";
import { BookingPageDock } from "./booking-page-dock";
import {
  BarterCard,
  RECOMMENDED_RULES,
  RulesCard,
  UnavailableCard,
  type BookingRules,
} from "./settings-cards";
import { UnsavedModal } from "./unsaved-modal";
import { WeeklyHoursCard } from "./weekly-hours-card";

/** Stands in for the request a real backend would take. */
const SAVE_MS = 700;
const TOAST_MS = 5000;

type Settings = Readonly<{
  hours: WeeklyHours;
  periods: readonly UnavailablePeriod[];
  rules: BookingRules;
}>;

const INITIAL: Settings = {
  hours: DEFAULT_HOURS,
  periods: DEFAULT_UNAVAILABLE,
  rules: RECOMMENDED_RULES,
};

/** Names what differs between two versions, or null when nothing does. */
function describeChanges(saved: Settings, draft: Settings): string | null {
  const changed = [
    DAYS.some((day) => !sameHours(saved.hours[day], draft.hours[day])) && "weekly hours",
    JSON.stringify(saved.periods) !== JSON.stringify(draft.periods) && "unavailable days",
    JSON.stringify(saved.rules) !== JSON.stringify(draft.rules) && "booking rules",
  ].filter((item) => item !== false);
  return changed.length > 0 ? changed.join(" and ") : null;
}

export function AvailabilityEditor() {
  const router = useRouter();
  const [saved, setSaved] = useState(INITIAL);
  const [draft, setDraft] = useState(INITIAL);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(false);
  const [addingDays, setAddingDays] = useState(false);
  const [leavingTo, setLeavingTo] = useState<string | null>(null);

  const changed = describeChanges(saved, draft);
  const update = (patch: Partial<Settings>) => setDraft({ ...draft, ...patch });
  useUnsavedChanges(changed !== null, setLeavingTo);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  async function save() {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, SAVE_MS));
    setSaved(draft);
    setSaving(false);
  }

  async function saveAndStay() {
    await save();
    setToast(true);
  }

  async function saveAndLeave(href: string) {
    await save();
    router.push(href);
  }

  return (
    <div className="mx-auto max-w-[1174px] px-4 pt-7 pb-28 lg:pr-10 lg:pl-8">
      <GuardedLink
        href="/bookings"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-secondary"
      >
        <ArrowLeftIcon size={14} aria-hidden />
        Bookings
      </GuardedLink>
      <header className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold">Availability</h1>
          <p className="mt-1.5 text-[14px] text-secondary">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-[39px] items-center gap-2 rounded-[10px] border border-line px-3.5 text-[13px] font-medium">
            <GlobeIcon size={15} aria-hidden />
            Asia/Kolkata (IST)
          </span>
          <Button
            size="md"
            disabled={!changed || saving}
            onClick={saveAndStay}
            className="disabled:bg-[#eceae7] disabled:text-disabled"
          >
            {saving ? "Saving…" : "Save availability"}
          </Button>
        </div>
      </header>

      {/* Locked while saving so an edit can't land between the save and its result. */}
      <div
        inert={saving}
        className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]"
      >
        <WeeklyHoursCard hours={draft.hours} onChange={(hours) => update({ hours })} />
        <div className="flex flex-col gap-6">
          <UnavailableCard
            periods={draft.periods}
            onAdd={() => setAddingDays(true)}
            onRemove={(removed) =>
              update({ periods: draft.periods.filter((period) => period !== removed) })
            }
          />
          <RulesCard rules={draft.rules} onChange={(rules) => update({ rules })} />
          <BarterCard />
        </div>
      </div>

      <BookingPageDock />
      {addingDays && (
        <AddDaysModal
          periods={draft.periods}
          onClose={() => setAddingDays(false)}
          onAdd={(period) => {
            update({ periods: addPeriod(draft.periods, period) });
            setAddingDays(false);
          }}
        />
      )}
      {leavingTo && changed && (
        <UnsavedModal
          changed={changed}
          saving={saving}
          onDiscard={() => {
            setDraft(saved);
            router.push(leavingTo);
          }}
          onSave={() => saveAndLeave(leavingTo)}
          onKeepEditing={() => setLeavingTo(null)}
        />
      )}
      {toast && <Toast message="Availability saved · Your booked calls stay as they are" />}
    </div>
  );
}
