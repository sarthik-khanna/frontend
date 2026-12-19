import type { Metadata } from "next";
import { WebsiteBuilder } from "@/components/website/website-builder";

export const metadata: Metadata = { title: "Your website" };

export default function WebsiteRoute() {
  return <WebsiteBuilder />;
}
