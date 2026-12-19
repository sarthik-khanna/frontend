export type Profile = Readonly<{ firstName: string; lastName: string; username: string }>;

const KEY = "creators.profile";
const DEFAULT_USERNAME = "aanya";

/** Carries the new profile from sign-up to the website preview for this tab only. */
export function saveProfile(profile: Profile): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(profile));
  } catch (error) {
    // Storage can be blocked; the preview then shows the default handle.
    console.warn("Could not store the profile for the preview", error);
  }
}

export function readUsername(): string {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (stored && typeof stored === "object" && "username" in stored) {
      const { username } = stored;
      if (typeof username === "string" && username) return username;
    }
  } catch (error) {
    console.warn("Could not read the stored profile", error);
  }
  return DEFAULT_USERNAME;
}

export const defaultUsername = () => DEFAULT_USERNAME;
