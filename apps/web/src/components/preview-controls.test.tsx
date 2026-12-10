import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PreviewControls } from "@/components/preview-controls";

describe("preview status controls", () => {
  it("explains that notifications are not connected", async () => {
    const user = userEvent.setup();
    render(<PreviewControls />);

    await user.click(screen.getByRole("button", { name: "Notifications" }));

    expect(screen.getByText("Notifications are not connected")).toBeInTheDocument();
    expect(screen.getByText(/no notification service or live events/i)).toBeInTheDocument();
  });

  it("explains that there is no signed-in profile", async () => {
    const user = userEvent.setup();
    render(<PreviewControls />);

    await user.click(screen.getByRole("button", { name: "Profile status" }));

    expect(screen.getByText("No signed-in account")).toBeInTheDocument();
    expect(screen.getByText(/authentication and account settings are not available/i)).toBeInTheDocument();
  });
});
