import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { WebsiteBuilder } from "@/components/website/website-builder";
import { saveProfile } from "@/lib/profile-store";

test("shows the new handle, and colour and font can be changed", async () => {
  const user = userEvent.setup();
  saveProfile({ firstName: "Maya", lastName: "Chen", username: "maya.chen" });
  render(<WebsiteBuilder />);
  expect(screen.getByText("creators.app/maya.chen")).toBeVisible();

  await user.click(screen.getByRole("radio", { name: "Orange" }));
  await user.click(screen.getByRole("radio", { name: "Urbanist" }));
  expect(screen.getByRole("radio", { name: "Orange" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "Purple" })).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "Urbanist" })).toBeChecked();
});
