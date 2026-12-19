import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { BookingsDashboard } from "@/components/bookings/bookings-dashboard";
import { CallNotification } from "@/components/dashboard/call-notification";

const request = (name: string) => screen.queryByRole("article", { name: `Request from ${name}` });

describe("bookings dashboard", () => {
  test("declining from the details drawer removes the request, and Undo restores it", async () => {
    const user = userEvent.setup();
    render(<BookingsDashboard phase="upcoming" />);

    await user.click(within(request("Priya Sharma")!).getByRole("button", { name: "View details" }));
    const drawer = screen.getByRole("dialog", { name: "Request from Priya Sharma" });
    expect(drawer).toHaveTextContent("Held safely until you accept");
    await user.click(within(drawer).getByRole("button", { name: "Decline" }));

    const modal = screen.getByRole("dialog", { name: "Decline Priya’s request?" });
    await user.click(within(modal).getByRole("radio", { name: "Other" }));
    await user.type(within(modal).getByRole("textbox"), "Sorry!");
    expect(modal).toHaveTextContent("6 / 300");
    await user.click(within(modal).getByRole("button", { name: "Decline request" }));

    expect(request("Priya Sharma")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Priya is refunded ₹1,500");
    expect(screen.getByText("₹24,300")).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Undo" }));
    expect(request("Priya Sharma")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  test("accepting a request adds it to the upcoming list in date order", async () => {
    const user = userEvent.setup();
    render(<BookingsDashboard phase="upcoming" />);
    await user.click(within(request("Rohan Mehta")!).getByRole("button", { name: "Accept" }));

    expect(request("Rohan Mehta")).not.toBeInTheDocument();
    const names = screen.getAllByRole("listitem").map((row) => within(row).getByRole("heading").textContent);
    expect(names).toEqual(["Kabir Singh", "Ananya Rao", "Rohan Mehta", "Meera Iyer"]);
  });

  test("cancelling all upcoming calls also clears the next call card", async () => {
    const user = userEvent.setup();
    render(<BookingsDashboard phase="upcoming" />);
    await user.click(screen.getByRole("button", { name: "Manage calls, Kabir Singh" }));
    await user.click(screen.getByRole("button", { name: "Cancel all upcoming calls" }));

    expect(screen.getByText("No upcoming calls.")).toBeVisible();
    expect(screen.queryByRole("region", { name: "Next call" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByRole("region", { name: "Next call" })).toBeInTheDocument();
  });

  test.each([
    ["upcoming", "Opens at 3:50 PM", "Starts in 2h 15m"],
    ["soon", "Join call", "Starts in 8 min"],
    ["live", "Join now", "Live"],
  ] as const)("the %s phase shows its own action and status", (phase, action, status) => {
    render(<BookingsDashboard phase={phase} />);
    const card = screen.getByRole("region", { name: "Next call" });
    const button = within(card).getByRole("button", { name: action });
    expect(button.hasAttribute("disabled")).toBe(phase === "upcoming");
    expect(screen.getByText(status)).toBeVisible();
  });
});

describe("call notification", () => {
  test("links to the live call and can be dismissed", async () => {
    const user = userEvent.setup();
    render(<CallNotification phase="live" />);
    expect(screen.getByRole("link", { name: "Join now" })).toHaveAttribute("href", "/bookings?call=live");
    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
