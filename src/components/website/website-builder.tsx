"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { defaultUsername, readUsername } from "@/lib/profile-store";
import { Benefits, CustomizePanel } from "./customize-panel";
import { SitePreview } from "./site-preview";
import { COLORS, FONTS, type SiteColor, type SiteFont } from "./themes";

const noSubscription = () => () => {};

export function WebsiteBuilder() {
  const username = useSyncExternalStore(noSubscription, readUsername, defaultUsername);
  const [color, setColor] = useState<SiteColor>(COLORS[0]);
  const [font, setFont] = useState<SiteFont>(FONTS[0]);

  return (
    <main className="type-inter mx-auto min-h-screen max-w-[1440px] px-4 pt-10 pb-24 lg:px-12">
      <header className="text-center">
        <h1 className="text-[30px] font-bold text-primary">Here’s your website</h1>
        <p className="mt-1 text-[15px] text-secondary">Preview and customize the look — you can always change this later.</p>
      </header>
      <div className="mt-[43px] grid gap-[23px] lg:grid-cols-[minmax(0,800px)_minmax(0,512px)]">
        <SitePreview username={username} color={color} font={font} />
        <div className="flex flex-col gap-[13px] lg:pt-[3px]">
          <CustomizePanel color={color} font={font} onColor={setColor} onFont={setFont} />
          <Benefits />
        </div>
      </div>
      <div className="mt-[43px] flex flex-wrap gap-[17px] text-[16px]">
        <Link href="/bookings/intro" className="flex h-16 items-center rounded-[10px] bg-accent px-[21px] font-medium text-white transition hover:brightness-110">
          Complete Building the Website
        </Link>
        <Link href="/home" className="flex h-16 items-center rounded-[10px] border border-line bg-sand-soft px-[38px] text-primary transition hover:bg-sand">
          Skip to Dashboard
        </Link>
      </div>
    </main>
  );
}
