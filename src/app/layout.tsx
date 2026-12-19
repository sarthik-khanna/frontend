import type { Metadata } from "next";
import { DM_Sans, Figtree, Geist, Inter, Manrope, Urbanist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter-family", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope-family", subsets: ["latin"] });

// Only used by the website font picker, so they are not preloaded.
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], preload: false });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], preload: false });
const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], preload: false });

const fontVariables = [geist, inter, manrope, figtree, dmSans, urbanist]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  title: { default: "Creators.app", template: "%s · Creators.app" },
  description: "Sign up, build your creator website and manage paid 1:1 call bookings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
