import type { Metadata } from "next";
import { AvailabilityEditor } from "@/components/availability/availability-editor";

export const metadata: Metadata = { title: "Availability" };

export default function AvailabilityRoute() {
  return <AvailabilityEditor />;
}
