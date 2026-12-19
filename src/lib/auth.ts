/**
 * Validation plus a stand-in for the auth backend. The design has no API, so
 * the demo accounts below decide which branch of the flow a visitor sees.
 */
const DEMO_ACCOUNTS: Readonly<Record<string, string>> = {
  "aanya@example.com": "Creator#2026",
};
const DEMO_OTP = "482916";
const TAKEN_USERNAMES: ReadonlySet<string> = new Set(["maya", "karina", "kabir"]);

export const OTP_LENGTH = 6;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES: ReadonlySet<string> = new Set(["image/png", "image/jpeg"]);

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isStrongPassword(value: string): boolean {
  return (
    value.length >= 8 && /[a-z]/i.test(value) && /\d/.test(value) && /[^a-z0-9\s]/i.test(value)
  );
}

export function accountExists(email: string): boolean {
  return Object.hasOwn(DEMO_ACCOUNTS, email.trim().toLowerCase());
}

export function passwordMatches(email: string, password: string): boolean {
  const key = email.trim().toLowerCase();
  return accountExists(key) && DEMO_ACCOUNTS[key] === password;
}

export function otpMatches(code: string): boolean {
  return code === DEMO_OTP;
}

/** Keeps ten national digits, dropping a pasted +91 prefix. */
export function phoneDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  const hasCountryCode = value.trim().startsWith("+91") || digits.length > 10;
  return (hasCountryCode ? digits.replace(/^91/, "") : digits).slice(0, 10);
}

export function formatPhone(digits: string): string {
  if (!digits) return "";
  return `+91 ${digits.slice(0, 5)}${digits.length > 5 ? ` ${digits.slice(5)}` : ""}`;
}

export function normaliseUsername(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30);
}

export function isUsernameTaken(username: string): boolean {
  return TAKEN_USERNAMES.has(username);
}

export function suggestUsernames(firstName: string, lastName: string): string[] {
  const first = normaliseUsername(firstName);
  const last = normaliseUsername(lastName);
  return [`${first}.${last}`, `${first}_${last.charAt(0)}`, `its${first}`];
}

/** Returns the error to show for a chosen file, or null when it is usable. */
export function photoError(file: Pick<File, "size" | "type">): string | null {
  if (!PHOTO_TYPES.has(file.type)) {
    return "This file type isn’t supported. Please use a PNG or JPG under 5MB.";
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return "This file is too large. Please use a PNG or JPG under 5MB.";
  }
  return null;
}
