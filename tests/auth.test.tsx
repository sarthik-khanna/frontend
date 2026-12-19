import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { AuthFlow } from "@/components/auth/auth-flow";
import { readUsername, saveProfile } from "@/lib/profile-store";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

beforeEach(() => {
  push.mockClear();
  sessionStorage.clear();
});

async function openDialog() {
  const user = userEvent.setup();
  render(<AuthFlow />);
  await user.click(screen.getByRole("button", { name: "Sign In" }));
  return user;
}

async function enterEmail(email: string) {
  const user = await openDialog();
  await user.type(screen.getByLabelText("Email"), email);
  await user.click(screen.getByRole("button", { name: "Continue with Email" }));
  return user;
}

async function openProfile() {
  const user = await openDialog();
  await user.click(screen.getByRole("button", { name: "Sign in with Google" }));
  return user;
}

describe("sign in and sign up", () => {
  test("rejects an invalid email address", async () => {
    await enterEmail("not-an-email");
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter a valid email address.");
  });

  test("a known email goes to log in, and a wrong password is refused", async () => {
    const user = await enterEmail("aanya@example.com");
    await user.type(screen.getByLabelText("Password"), "wrong");
    await user.click(screen.getByRole("button", { name: "Log In" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Incorrect password");
  });

  test("the reset link path leads back to log in", async () => {
    const user = await enterEmail("aanya@example.com");
    await user.click(screen.getByRole("button", { name: "Forgot password?" }));
    await user.click(screen.getByRole("button", { name: "Send Reset Link" }));
    expect(screen.getByText("Check your inbox")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Back to Log In" }));
    expect(screen.getByText("Enter your password")).toBeVisible();
  });

  test("a new email must create a strong password", async () => {
    const user = await enterEmail("new@example.com");
    const submit = screen.getByRole("button", { name: "Create Account" });
    await user.type(screen.getByLabelText("Password"), "short");
    await user.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("8+ characters");
    expect(submit).toBeDisabled();
    await user.type(screen.getByLabelText("Password"), "er-pass-1");
    await user.click(submit);
    expect(screen.getByText("Complete your profile")).toBeVisible();
  });

  test("a pasted phone code is checked, and a wrong code can be corrected", async () => {
    const user = await openDialog();
    await user.click(screen.getByRole("button", { name: "Use Mobile Number" }));
    await user.type(screen.getByLabelText("Mobile number"), "9876543210");
    await user.click(screen.getByRole("button", { name: "Send Code" }));
    expect(screen.getByText(/\+91 98765 43210/)).toBeVisible();

    await user.click(screen.getByLabelText("Digit 1"));
    await user.paste("111111");
    await user.click(screen.getByRole("button", { name: "Verify" }));
    expect(screen.getByRole("alert")).toHaveTextContent("didn’t match");

    await user.click(screen.getByLabelText("Digit 6"));
    await user.keyboard("{Backspace}");
    expect(screen.getByLabelText("Digit 6")).toHaveValue("");
    await user.click(screen.getByLabelText("Digit 1"));
    await user.paste("482916");
    await user.click(screen.getByRole("button", { name: "Verify" }));
    expect(screen.getByText("Complete your profile")).toBeVisible();
  });

  test("Escape closes the dialog and returns focus to the button that opened it", async () => {
    const user = await openDialog();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign In" })).toHaveFocus();
  });
});

describe("profile", () => {
  test("offers other usernames when one is taken", async () => {
    const user = await openProfile();
    await user.type(screen.getByLabelText("First Name"), "Maya");
    await user.type(screen.getByLabelText("Last Name"), "Chen");
    await user.type(screen.getByLabelText("Username"), "maya");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText("This username is already taken.")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "maya.chen" }));
    expect(screen.getByLabelText("Username")).toHaveValue("maya.chen");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText("A profile photo is required")).toBeVisible();
    expect(push).not.toHaveBeenCalled();
  });

  test("refuses a photo of the wrong type", async () => {
    await openProfile();
    const user = userEvent.setup({ applyAccept: false });
    const file = new File(["x"], "notes.pdf", { type: "application/pdf" });
    await user.upload(screen.getByTestId("photo-input"), file);
    expect(screen.getByRole("alert")).toHaveTextContent("isn’t supported");
  });

  test("a saved username is read back, and damaged storage falls back", () => {
    saveProfile({ firstName: "Maya", lastName: "Chen", username: "maya.chen" });
    expect(readUsername()).toBe("maya.chen");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    sessionStorage.setItem("creators.profile", "{broken");
    expect(readUsername()).toBe("aanya");
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });
});
