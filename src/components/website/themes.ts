export const COLORS = [
  { name: "Purple", value: "#592eff" },
  { name: "Charcoal", value: "#000000" },
  { name: "Orange", value: "#ff4d00" },
  { name: "Red", value: "#e9281f" },
] as const;

export const FONTS = [
  { name: "Geist", family: "var(--font-geist)" },
  { name: "Figtree", family: "var(--font-figtree)" },
  { name: "DM Sans", family: "var(--font-dm-sans)" },
  { name: "Urbanist", family: "var(--font-urbanist)" },
] as const;

export type SiteColor = (typeof COLORS)[number];
export type SiteFont = (typeof FONTS)[number];
