import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingsDashboard } from "@/components/bookings/bookings-dashboard";
import { parseCallPhase } from "@/lib/bookings";

export const metadata: Metadata = { title: "Bookings" };

/** `?call=soon` and `?call=live` show the minutes-before and in-progress states. */
async function Dashboard({ searchParams }: Pick<PageProps<"/bookings">, "searchParams">) {
  const phase = parseCallPhase((await searchParams).call);
  return <BookingsDashboard key={phase} phase={phase} />;
}

export default function BookingsRoute({ searchParams }: PageProps<"/bookings">) {
  return (
    <Suspense>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}
