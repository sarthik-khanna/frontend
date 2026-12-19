import { CaretDownIcon, ImageIcon, PaperPlaneTiltIcon, PushPinIcon, SealCheckIcon } from "@phosphor-icons/react/ssr";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { PortraitAvatar, SunsetYoga } from "./artwork";
import type { SiteColor, SiteFont } from "./themes";

const HIGHLIGHTS = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];
const PLANS = [
  { name: "Community", price: "₹199", perks: "Community posts & Lives" },
  { name: "Inner Circle", price: "₹599", perks: "Everything + 1:1 access" },
];

function MediaTile({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={cx("flex items-center justify-center bg-[#d0cecb]", className)}>
      {children ?? <ImageIcon size={11} aria-hidden className="text-primary" />}
    </div>
  );
}

function ProfileColumn() {
  return (
    <div className="w-[211px] shrink-0">
      <div className="relative h-[341px] overflow-hidden rounded-[13px] bg-sand text-center">
        <SunsetYoga className="h-[220px] w-full rounded-[13px]" />
        <PortraitAvatar className="absolute top-[190px] left-1/2 size-[58px] -translate-x-1/2 rounded-full border-2 border-(--site-color)" />
        <p className="mt-[33px] flex items-center justify-center gap-1 text-[12.5px] font-semibold text-primary">
          Maya Chen <SealCheckIcon size={9} aria-hidden />
        </p>
        <p className="mx-3 mt-2 text-[7.7px] leading-[10.4px] text-secondary">
          Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels
          good, one mindful step at a time <b className="font-semibold text-(--site-color)">see more</b>
        </p>
        <div className="absolute inset-x-3 bottom-0 flex gap-[5px] text-[8.8px] font-semibold">
          <span className="flex h-[27px] flex-1 items-center justify-center rounded-[5px] bg-(--site-color) text-white">Send Enquiry</span>
          <span className="flex h-[27px] flex-1 items-center justify-center gap-1 rounded-[5px] border border-line bg-white text-primary">
            Connect <CaretDownIcon size={8} aria-hidden />
          </span>
        </div>
      </div>
      <div className="mt-[14px] h-[79px] overflow-hidden rounded-[9px] bg-sand py-2 pl-[7px]">
        <p className="text-[9.9px] font-semibold text-primary">Highlights</p>
        <div className="mt-2 flex gap-[2px]">
          {HIGHLIGHTS.map((label) => (
            <div key={label} className="w-9 shrink-0 text-center text-[5.5px] text-primary">
              <div className="checker mb-1 h-[33px] rounded-[4px]" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PostMeta({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-1 text-[6.6px] text-secondary">{children}</p>;
}

function FeedColumn() {
  return (
    <div className="w-[302px] shrink-0 text-primary">
      <div className="flex gap-[6px] text-[7.7px] font-medium">
        <span className="rounded-full bg-primary px-[9px] py-[6px] text-white">All</span>
        <span className="rounded-full border border-line px-[9px] py-[5px]">Members Only</span>
        <span className="rounded-full border border-line px-[9px] py-[5px]">Public</span>
      </div>
      <p className="mt-[7px] mb-[10px] text-[8.8px] font-semibold">Recent</p>
      <PostMeta>
        <PushPinIcon size={8} aria-hidden /> <span className="font-medium">Pinned</span> 1h ago
      </PostMeta>
      <div className="mt-[7px] grid h-[187px] grid-cols-[175px_1fr_1fr] grid-rows-2 gap-[2px] overflow-hidden rounded-[9px]">
        <MediaTile className="row-span-2" />
        <MediaTile />
        <MediaTile />
        <MediaTile />
        <MediaTile className="bg-[#52514e]">
          <span className="text-[13px] font-semibold text-white">+3</span>
        </MediaTile>
      </div>
      <p className="mt-[7px] text-[8.8px] font-medium">Sunday market haul + what’s in my studio bag this week</p>
      <div className="my-[10px] border-t border-line" />
      <PostMeta>2h ago</PostMeta>
      <p className="mt-[6px] text-[8.8px] font-medium">
        Three things I wish someone told me before my first year of teaching yoga: your body will not look like your
        students’ bodies, rest is a practice not a reward, and the…
      </p>
      <p className="mt-[3px] text-[7.1px] font-semibold text-ink">see more</p>
      <div className="my-[10px] border-t border-line" />
      <PostMeta>5h ago</PostMeta>
      <div className="mt-[5px] grid h-[187px] grid-cols-[175px_1fr] grid-rows-2 gap-[2px] overflow-hidden rounded-[9px]">
        <MediaTile className="row-span-2" />
        <MediaTile />
        <MediaTile />
      </div>
      <p className="mt-[8px] text-[8.8px] font-medium">Studio shoot</p>
      <div className="my-[10px] border-t border-line" />
      <PostMeta>18h ago</PostMeta>
    </div>
  );
}

function OffersColumn() {
  return (
    <div className="w-[165px] shrink-0 text-primary">
      <div className="relative flex h-[153px] flex-col items-start overflow-hidden rounded-[13px] bg-[linear-gradient(150deg,var(--site-color)_10%,#1d1830_85%)] p-[11px] text-white">
        <span aria-hidden className="absolute -top-11 left-[88px] size-[121px] rounded-full bg-white/8" />
        <span className="flex items-center gap-1 rounded-[4px] bg-white/20 px-[5px] py-[3px] text-[5.5px] font-semibold">
          <span className="size-[3px] rounded-full bg-danger" /> UPCOMING EVENT
        </span>
        <p className="mt-auto text-[10.5px] font-semibold">Live Q&amp;A: Building a Slow Morning Routine</p>
        <p className="my-[5px] text-[6.6px] text-white/70">Sun, Aug 24 · 7:00 PM</p>
        <span className="rounded-[4px] bg-white px-[9px] py-[5px] text-[6.6px] font-semibold text-ink">Set Reminder</span>
      </div>
      <div aria-hidden className="mt-[5px] flex justify-center gap-[4px]">
        <span className="h-[3px] w-[9px] rounded-full bg-ink" />
        <span className="size-[3px] rounded-full bg-line" />
        <span className="size-[3px] rounded-full bg-line" />
      </div>
      <p className="mt-[14px] flex items-center justify-between text-[9.9px] font-semibold">
        Subscriptions <span className="text-[6.6px] text-ink">View all ›</span>
      </p>
      {PLANS.map(({ name, price, perks }) => (
        <div key={name} className="mt-[7px] flex h-[99px] flex-col justify-between rounded-[9px] border border-line bg-sand p-[11px]">
          <p className="text-[8.8px] font-medium">{name}</p>
          <p className="text-[12px] font-semibold">
            {price} <span className="text-[6.6px] font-normal text-secondary">/mo</span>
          </p>
          <p className="text-[6.6px] text-secondary">{perks}</p>
          <span className="flex h-[27px] items-center justify-center rounded-[5px] bg-(--site-color) text-[8.8px] font-semibold text-white">
            Subscribe
          </span>
        </div>
      ))}
    </div>
  );
}

type SitePreviewProps = { username: string; color: SiteColor; font: SiteFont };

/** A static picture of the creator's site, drawn at the design's 0.55 scale. */
export function SitePreview({ username, color, font }: SitePreviewProps) {
  const theme = { "--site-color": color.value, fontFamily: font.family, lineHeight: 1.3 } as CSSProperties;
  return (
    <section aria-label="Website preview" className="h-[761px] w-full max-w-[800px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
      <div className="flex h-11 items-center gap-2 bg-sand pl-4">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden className="size-2 rounded-full bg-[#d0cecb]" />
        ))}
        <span className="rounded-full bg-white px-3 py-1 text-[13px] text-secondary">creators.app/{username}</span>
      </div>
      <div tabIndex={0} role="group" aria-label="Scroll sideways to see the whole preview" className="relative h-[717px] overflow-x-auto overflow-y-hidden" style={theme}>
        <span aria-hidden className="absolute inset-y-0 left-[791px] hidden w-[9px] bg-[#d9d9d9] lg:block">
          <span className="mx-auto mt-1 block h-[51px] w-[7px] rounded-full bg-[#85838e]" />
        </span>
        <div className="w-[791px]">
          <div className="flex h-[39px] items-center border-b border-line px-[22px] text-[8.8px] font-medium text-primary">
            <span className="border-b border-primary pb-[2px] font-semibold">Home</span>
            <span className="ml-[18px] pb-[2px]">Exclusive</span>
            <span className="ml-auto font-semibold">Log In</span>
            <span className="mx-[14px] rounded-[5px] bg-(--site-color) px-[13px] py-[7px] font-semibold text-white">Join</span>
            <PaperPlaneTiltIcon size={9} aria-hidden />
          </div>
          <div className="flex gap-[13px] px-[43px] pt-[28px]">
            <ProfileColumn />
            <FeedColumn />
            <OffersColumn />
          </div>
        </div>
      </div>
    </section>
  );
}
