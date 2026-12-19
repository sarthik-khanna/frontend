import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { AvailabilityEditor } from "@/components/availability/availability-editor";
import { NavigationGuardProvider } from "@/components/dashboard/navigation-guard";
import { Sidebar } from "@/components/dashboard/sidebar";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/bookings/availability",
}));

beforeEach(() => push.mockClear());

function setup() {
  const user = userEvent.setup();
  render(
    <NavigationGuardProvider>
      <Sidebar />
      <AvailabilityEditor />
    </NavigationGuardProvider>,
  );
  return user;
}

const saveButton = () => screen.getByRole("button", { name: "Save availability" });
const row = (day: string) =>
  screen.getAllByRole("listitem").find((item) => within(item).queryByRole("checkbox", { name: day }))!;

describe("weekly hours", () => {
  test("adds hours at a chosen time, then saves", async () => {
    const user = setup();
    expect(saveButton()).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Add hours to Monday" }));
    await user.click(screen.getByRole("button", { name: "Start time, 7:00 PM" }));
    expect(screen.getByRole("option", { name: "4:00 PM In use" })).toBeDisabled();
    await user.keyboard("{ArrowDown}{Enter}");
    await user.click(screen.getByRole("button", { name: "Add these hours" }));
    expect(row("Monday")).toHaveTextContent("7:30 – 9:00 PM");

    await user.click(saveButton());
    expect(screen.getByRole("button", { name: "Saving…" })).toBeDisabled();
    expect(await screen.findByRole("status", {}, { timeout: 2000 })).toHaveTextContent("Availability saved");
    expect(saveButton()).toBeDisabled();
  });

  test("refuses hours that overlap existing ones", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Add hours to Monday" }));
    await user.click(screen.getByRole("button", { name: "Start time, 7:00 PM" }));
    await user.click(screen.getByRole("option", { name: "9:00 AM" }));
    expect(screen.getByRole("alert")).toHaveTextContent("overlap");
    expect(screen.getByRole("button", { name: "Add these hours" })).toBeDisabled();
  });

  test("copies a day's hours to the other weekdays", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Copy Monday’s hours" }));
    await user.click(screen.getByRole("checkbox", { name: "Copy to Sunday" }));
    await user.click(screen.getByRole("button", { name: "Copy to 5 days" }));
    expect(row("Friday")).toHaveTextContent("3:00 – 6:00 PM");
    expect(row("Sunday")).toHaveTextContent("3:00 – 6:00 PM");

    await user.click(screen.getByRole("button", { name: "Copy Monday’s hours" }));
    expect(screen.getAllByText("Same hours")).toHaveLength(5);
    expect(screen.getByRole("button", { name: "Copy to Saturday" })).toBeEnabled();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Same hours")).not.toBeInTheDocument();
  });

  test("removing a day's only hours makes it unavailable", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /^Remove .* from Friday$/ }));
    expect(row("Friday")).toHaveTextContent("Unavailable");
  });
});

describe("unavailable days", () => {
  test("warns about booked calls and adds the range", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Add unavailable days" }));
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByRole("button", { name: "Fri, Oct 16, already unavailable" })).toBeDisabled();
    await user.click(dialog.getByRole("button", { name: "Tue, Oct 20" }));
    await user.click(dialog.getByRole("button", { name: "Thu, Oct 22" }));
    expect(dialog.getByText("Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable")).toBeVisible();
    expect(dialog.getByRole("status")).toHaveTextContent("2 booked calls fall on these days");
    await user.type(dialog.getByRole("textbox"), "Goa shoot");
    await user.click(dialog.getByRole("button", { name: "Add unavailable days" }));
    expect(screen.getByRole("button", { name: "Remove Goa shoot, OCT 20–22" })).toBeVisible();
  });

  test("a range across days already taken cannot be added", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Add unavailable days" }));
    const dialog = within(screen.getByRole("dialog"));
    await user.click(dialog.getByRole("button", { name: "Wed, Oct 14" }));
    await user.click(dialog.getByRole("button", { name: "Mon, Oct 19" }));
    expect(dialog.getByRole("alert")).toBeVisible();
    expect(dialog.getByRole("button", { name: "Add unavailable days" })).toBeDisabled();
    await user.click(dialog.getByRole("button", { name: "Next month" }));
    expect(dialog.getByText("November 2026")).toBeVisible();
  });
});

describe("leaving with unsaved changes", () => {
  async function changeRuleAndLeave() {
    const user = setup();
    await user.selectOptions(screen.getByLabelText("Break between calls"), "30 min");
    await user.click(screen.getByRole("link", { name: "Bookings", current: false }));
    expect(screen.getByRole("dialog")).toHaveTextContent("You changed your booking rules.");
    return user;
  }

  test("Keep editing stays with the change intact", async () => {
    const user = await changeRuleAndLeave();
    await user.click(screen.getByRole("button", { name: "Keep editing" }));
    expect(push).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Break between calls")).toHaveValue("30 min");
    await user.click(screen.getByRole("button", { name: "Reset to recommended" }));
    expect(saveButton()).toBeDisabled();
  });

  test("Discard leaves at once", async () => {
    const user = await changeRuleAndLeave();
    await user.click(screen.getByRole("button", { name: "Discard" }));
    expect(push).toHaveBeenCalledWith("/bookings");
  });

  test("Save and leave saves first", async () => {
    const user = await changeRuleAndLeave();
    await user.click(screen.getByRole("button", { name: "Save and leave" }));
    expect(push).not.toHaveBeenCalled();
    await waitFor(() => expect(push).toHaveBeenCalledWith("/bookings"), { timeout: 2000 });
  });
});

test("the booking page link can be copied", async () => {
  const user = setup();
  await user.click(screen.getByRole("button", { name: "Copy" }));
  expect(await screen.findByRole("button", { name: "Copied" })).toBeVisible();
  expect(await navigator.clipboard.readText()).toBe("https://creator.link/aisha");
});
