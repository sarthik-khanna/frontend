import { describe, expect, test } from "vitest";
import {
  accountExists, formatPhone, isStrongPassword, isValidEmail, MAX_PHOTO_BYTES,
  otpMatches, passwordMatches, phoneDigits, photoError, suggestUsernames,
} from "@/lib/auth";
import {
  addBlock, copyHours, DEFAULT_HOURS, defaultCopyTargets, formatBlock, isSlotInUse,
  joinDays, overlaps, sameHours, suggestBlock, timeSlots, toggleDay,
} from "@/lib/availability";
import { mergeUpcoming, parseCallPhase, REQUESTS, UPCOMING } from "@/lib/bookings";
import { countDays, formatDate, monthCells, pickDay, rangeTile, rangesOverlap, shiftMonth } from "@/lib/calendar";
import { clampOffset, coverScale, sourceRect } from "@/lib/crop";

describe("auth", () => {
  test("validates email addresses", () => {
    expect(isValidEmail("aanya@example.com")).toBe(true);
    expect(isValidEmail("aanya.kapoor")).toBe(false);
  });

  test("requires a letter, a number, a symbol and 8+ characters", () => {
    expect(isStrongPassword("weak123")).toBe(false);
    expect(isStrongPassword("longenough1")).toBe(false);
    expect(isStrongPassword("longenough1!")).toBe(true);
  });

  test("matches accounts regardless of case, and never inherited object keys", () => {
    expect(accountExists(" Aanya@Example.com ")).toBe(true);
    expect(accountExists("constructor")).toBe(false);
    expect(passwordMatches("aanya@example.com", "nope")).toBe(false);
    expect(otpMatches("000000")).toBe(false);
  });

  test("formats phone numbers and strips a pasted country code", () => {
    expect(formatPhone(phoneDigits("+91 98765 43210"))).toBe("+91 98765 43210");
    expect(phoneDigits("9198765432")).toBe("9198765432");
    expect(formatPhone("")).toBe("");
  });

  test("suggests the usernames shown in the design", () => {
    expect(suggestUsernames("Aanya", "Kapoor")).toEqual(["aanya.kapoor", "aanya_k", "itsaanya"]);
  });

  test("rejects oversized and unsupported photos", () => {
    expect(photoError({ type: "image/png", size: 100 })).toBeNull();
    expect(photoError({ type: "image/png", size: MAX_PHOTO_BYTES + 1 })).toMatch(/too large/);
    expect(photoError({ type: "image/gif", size: 100 })).toMatch(/isn’t supported/);
  });
});

describe("availability", () => {
  test("drops the first meridiem when both times share it", () => {
    expect(formatBlock({ start: 600, end: 780 })).toBe("10:00 AM – 1:00 PM");
    expect(formatBlock({ start: 900, end: 1080 })).toBe("3:00 – 6:00 PM");
  });

  test("suggests 7–9 PM after Monday's last block", () => {
    expect(suggestBlock(DEFAULT_HOURS.Monday.blocks)).toEqual({ start: 1140, end: 1260 });
    expect(suggestBlock([])).toEqual({ start: 600, end: 780 });
  });

  test("keeps late suggestions inside the day", () => {
    const late = suggestBlock([{ start: 1200, end: 1410 }]);
    expect(late.start).toBeLessThan(late.end);
    expect(late.end).toBeLessThanOrEqual(1410);
  });

  test("flags used slots and overlapping blocks", () => {
    const { blocks } = DEFAULT_HOURS.Monday;
    expect(isSlotInUse(1080, blocks)).toBe(true);
    expect(isSlotInUse(1110, blocks)).toBe(false);
    expect(overlaps({ start: 840, end: 960 }, blocks)).toBe(true);
    expect(overlaps({ start: 1080, end: 1200 }, blocks)).toBe(false);
    expect(timeSlots(600, 660)).toEqual([600, 630, 660]);
  });

  test("adds blocks in order without mutating the original", () => {
    const next = addBlock(DEFAULT_HOURS, "Friday", { start: 480, end: 540 });
    expect(next.Friday.blocks[0].start).toBe(480);
    expect(DEFAULT_HOURS.Friday.blocks).toHaveLength(1);
  });

  test("turning on an empty day gives it default hours", () => {
    expect(toggleDay(DEFAULT_HOURS, "Sunday").Sunday).toEqual({ enabled: true, blocks: [{ start: 600, end: 780 }] });
    expect(toggleDay(DEFAULT_HOURS, "Monday").Monday.enabled).toBe(false);
  });

  test("copies to weekdays first, then falls back to Saturday", () => {
    const targets = defaultCopyTargets(DEFAULT_HOURS, "Monday");
    expect(targets).toEqual(["Tuesday", "Wednesday", "Thursday", "Friday"]);
    const copied = copyHours(DEFAULT_HOURS, "Monday", targets);
    expect(sameHours(copied.Friday, copied.Monday)).toBe(true);
    expect(defaultCopyTargets(copied, "Tuesday")).toEqual(["Saturday"]);
    expect(joinDays(["Monday", "Wednesday", "Friday"])).toBe("Mon, Wed and Fri");
  });
});

describe("calendar", () => {
  test("lays October 2026 out from Thursday", () => {
    const cells = monthCells({ year: 2026, month: 9 });
    expect(cells.slice(0, 4)).toEqual([null, null, null, "2026-10-01"]);
    expect(cells).toHaveLength(34);
  });

  test("builds and describes a range", () => {
    const range = pickDay(pickDay(null, "2026-10-20"), "2026-10-22");
    expect(range).toEqual({ start: "2026-10-20", end: "2026-10-22" });
    expect(countDays(range)).toBe(3);
    expect(formatDate(range.start)).toBe("Tue, Oct 20");
    expect(rangeTile(range)).toEqual({ month: "OCT", days: "20–22" });
    expect(pickDay(range, "2026-10-25")).toEqual({ start: "2026-10-25", end: "2026-10-25" });
    expect(pickDay({ start: "2026-10-20", end: "2026-10-20" }, "2026-10-12").start).toBe("2026-10-12");
  });

  test("crosses year boundaries and detects overlap", () => {
    expect(shiftMonth({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(rangesOverlap({ start: "2026-10-14", end: "2026-10-16" }, { start: "2026-10-15", end: "2026-10-18" })).toBe(true);
  });
});

describe("crop", () => {
  const image = { width: 1000, height: 500 };

  test("covers the frame and keeps the circle on the image", () => {
    const scale = coverScale(image, 376);
    expect(scale).toBeCloseTo(0.752);
    expect(clampOffset({ x: 9999, y: -9999 }, image, scale, 280)).toEqual({ x: 236, y: -48 });
  });

  test("maps the circle back to source pixels", () => {
    expect(sourceRect({ x: 0, y: 0 }, image, 1, 280)).toEqual({ x: 360, y: 110, side: 280 });
  });
});

describe("bookings", () => {
  test("falls back when the phase is unknown", () => {
    expect(parseCallPhase("live")).toBe("live");
    expect(parseCallPhase("nope")).toBe("upcoming");
    expect(parseCallPhase(undefined, "soon")).toBe("soon");
  });

  test("slots accepted requests into date order", () => {
    expect(mergeUpcoming(UPCOMING, REQUESTS).map((call) => call.date)).toEqual([5, 7, 8, 9, 10]);
  });
});
