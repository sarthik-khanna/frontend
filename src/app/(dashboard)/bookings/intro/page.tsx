import { ArrowUpRightIcon, CalendarDotsIcon, HandshakeIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { Initial } from "@/components/bookings/shared";
import { buttonClass } from "@/components/ui/button";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Set up bookings" };

const RINGS = ["size-[180px]", "size-[300px]", "size-[420px]"];
const STEP = "flex flex-col items-start p-7";
const STEP_NUMBER =
  "flex size-7 items-center justify-center rounded-lg bg-tint text-[13px] font-semibold";

/** Decorative sample request on the right of the hero. */
function HeroArt() {
  return (
    <div aria-hidden className="absolute top-1/2 left-[909px] hidden xl:block">
      {RINGS.map((size) => (
        <span
          key={size}
          className={cx(
            "absolute -translate-1/2 rounded-full border-[1.5px] border-white/9",
            size,
          )}
        />
      ))}
      <div className="absolute top-[-19px] left-[-63px] w-[260px] -translate-1/2 rotate-3 rounded-[14px] bg-white p-4 text-ink shadow-float">
        <div className="flex items-center gap-2">
          <Initial name="Priya" />
          <div>
            <p className="text-[13px] font-semibold">Priya Sharma</p>
            <p className="mt-0.5 text-[11px] whitespace-nowrap text-secondary">
              Video · 30 min · Thu 4:00 PM
            </p>
          </div>
          <p className="ml-auto text-[14px] font-semibold">₹1,500</p>
        </div>
        <div className="mt-3 flex gap-2">
          <span className={cx(buttonClass("outline"), "flex-1")}>Decline</span>
          <span className={cx(buttonClass(), "flex-1")}>Accept</span>
        </div>
      </div>
      <span className="absolute top-[73px] flex -translate-1/2 items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-ink">
        <HandshakeIcon size={12} />
        Nike wants a collab call
      </span>
    </div>
  );
}

export default function BookingsIntroRoute() {
  return (
    <div className="mx-auto max-w-[1174px] px-4 py-10 lg:px-10">
      <h1 className="text-[24px] font-semibold">Bookings</h1>
      <p className="mt-1.5 text-[14px] text-secondary">
        Get booked for 1:1 calls by fans and brands.
      </p>

      <section className="relative mt-5 flex flex-col items-start gap-[19px] overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:px-14 sm:py-[52px]">
        <p className="text-[12px] font-semibold tracking-[2px] text-[#aaa8b4]">
          BOOKINGS · 1:1 CALLS
        </p>
        <h2 className="text-[30px] leading-[38px] font-semibold sm:text-[38px] sm:leading-[46px]">
          Get paid for your time,
          <br />
          and let brands come to you
        </h2>
        <p className="max-w-[520px] text-[16px] leading-[25px] text-on-dark">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
          the hours and prices — and approve every request.
        </p>
        <Link
          href="/bookings/availability"
          className="flex h-12 items-center gap-2 rounded-xl bg-white px-[22px] text-[15px] font-semibold text-ink transition hover:bg-tint"
        >
          Set up bookings
          <ArrowUpRightIcon size={16} aria-hidden />
        </Link>
        <p className="text-[13px] text-[#9695a0]">
          Takes about 3 minutes. Nothing goes live until you share your link.
        </p>
        <HeroArt />
      </section>

      <section className="mt-5 rounded-[20px] border border-line">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-7 py-[18px]">
          {/* Copy matches the Figma file word for word. */}
          <h2 className="text-[12px] font-semibold tracking-[1.6px] text-secondary">
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </h2>
          <p className="flex items-center gap-1 text-[12px] font-medium text-secondary">
            <span aria-hidden className="h-1 w-7 rounded-full bg-line" />
            <span aria-hidden className="mr-1.5 h-1 w-7 rounded-full bg-line" />0 of 2 done
          </p>
        </header>
        <div className="grid divide-line max-lg:divide-y lg:grid-cols-2 lg:divide-x">
          <div className={STEP}>
            <span className={STEP_NUMBER}>1</span>
            <h3 className="mt-3 text-[17px] font-semibold">Set your hours &amp; prices</h3>
            <p className="mt-2 text-[14px] leading-[21px] text-secondary">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <Link href="/bookings/availability" className={cx(buttonClass(), "mt-5")}>
              <CalendarDotsIcon size={15} aria-hidden />
              Set hours &amp; prices
            </Link>
          </div>
          <div className={STEP}>
            <span className={STEP_NUMBER}>2</span>
            <h3 className="mt-3 flex items-center gap-2.5 text-[17px] font-semibold">
              Let AI take brand calls
              <span className="rounded-full bg-tint px-2.5 py-1 text-[11px] font-medium text-primary">
                Optional
              </span>
            </h3>
            <p className="mt-2 text-[14px] leading-[21px] text-secondary">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a
              summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
