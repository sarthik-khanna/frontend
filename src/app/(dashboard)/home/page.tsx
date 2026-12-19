import type { Metadata } from "next";
import { Suspense } from "react";
import { CallNotification } from "@/components/dashboard/call-notification";
import { parseCallPhase } from "@/lib/bookings";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Home" };

const LINE_COUNT = 6;

/** `?call=live` shows the call-started popup; the default is ten minutes before. */
async function Notification({ searchParams }: Pick<PageProps<"/home">, "searchParams">) {
  const phase = parseCallPhase((await searchParams).call, "soon");
  return phase === "upcoming" ? null : <CallNotification phase={phase} />;
}

function SkeletonCard() {
  return (
    <div className="flex h-[380px] flex-col gap-3 rounded-[14px] border border-line p-5">
      {Array.from({ length: LINE_COUNT }, (_, index) => (
        <div
          key={index}
          className={cx(
            "h-2.5 rounded-full",
            index % 2 === 0 ? "w-[64%]" : "w-[44%]",
            index === 0 ? "bg-[#d3d6c4]" : "bg-line",
          )}
        />
      ))}
    </div>
  );
}

/** The design shows Home as a skeleton behind the call notification. */
export default function HomeRoute({ searchParams }: PageProps<"/home">) {
  return (
    <div className="mx-auto max-w-[1174px] px-4 pt-8 pb-10 lg:pr-10 lg:pl-8">
      <h1 className="text-[24px] font-semibold">Good afternoon, Aanya</h1>
      <p className="mt-[25px] text-[14px] text-secondary">
        Here’s what’s happening with your page today.
      </p>
      <div aria-hidden className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-[110px] rounded-[14px] border border-line p-5">
            <div className="h-2.5 w-[90px] max-w-full rounded-full bg-line-strong" />
            <div className="mt-2.5 h-[22px] w-[60px] rounded-md bg-line" />
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-6 grid gap-4 lg:grid-cols-2">
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <Suspense>
        <Notification searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
