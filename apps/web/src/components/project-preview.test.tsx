import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProjectPreview } from "@/components/project-preview";

describe("static project preview", () => {
  it("switches device presentation without implying a running application", async () => {
    const user = userEvent.setup();
    render(<ProjectPreview />);

    await user.click(screen.getByRole("button", { name: "Mobile" }));

    expect(screen.getByRole("button", { name: "Mobile" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Static layout concept · no application running")).toBeInTheDocument();
  });
});
