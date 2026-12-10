import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProjectRequestForm } from "@/components/project-request-form";

describe("ProjectRequestForm local preview", () => {
  it("accepts a landing-page idea as an unsaved brief starter", () => {
    render(<ProjectRequestForm initialIdea="A fictional studio booking dashboard." />);

    expect(screen.getByLabelText(/Product description/)).toHaveValue("A fictional studio booking dashboard.");
    expect(screen.getByText(/not saved or sent/i)).toBeInTheDocument();
  });

  it("shows validation feedback without preparing an invalid request", async () => {
    const user = userEvent.setup();
    render(<ProjectRequestForm />);

    await user.type(screen.getByLabelText(/Project name/), "xy");
    await user.click(screen.getByRole("button", { name: /Continue to Requirements/ }));

    expect(screen.getByText("Use a project name between 3 and 80 characters.")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Local request preview" })).not.toBeInTheDocument();
  });

  it("prepares an in-browser preview and clearly says it is not submitted or saved", async () => {
    const user = userEvent.setup();
    render(<ProjectRequestForm />);

    await user.type(screen.getByLabelText(/Project name/), "Studio portal");
    await user.selectOptions(screen.getByLabelText(/Application type/), "Internal tool");
    await user.type(screen.getByLabelText(/Product description/), "Help the studio team coordinate bookings and follow-ups.");
    await user.type(screen.getByLabelText(/Target users/), "A small team of studio coordinators.");
    await user.click(screen.getByRole("button", { name: /Continue to Requirements/ }));
    await user.type(screen.getByLabelText(/Required features/), "Booking overview\nFollow-up list");
    await user.selectOptions(screen.getByLabelText(/Authentication requirement/), "Sign-in required");
    await user.type(screen.getByLabelText(/Access and permissions/), "The owner and coordinator can manage bookings.");
    await user.selectOptions(screen.getByLabelText(/Data persistence need/), "Persistent records are required");
    await user.click(screen.getByRole("button", { name: /Continue to Technology/ }));
    await user.click(screen.getByRole("button", { name: /Continue to Review/ }));
    await user.click(screen.getByRole("button", { name: /Prepare local preview/ }));

    expect(screen.getByRole("region", { name: "Local request preview" })).toBeInTheDocument();
    expect(screen.getByText("Your local brief preview is ready.")).toBeInTheDocument();
    expect(screen.getByText(/not sent to an API, saved, or submitted/i)).toBeInTheDocument();
    expect(screen.getByText("Studio portal")).toBeInTheDocument();
  });

  it("keeps entered fields when moving back through the steps", async () => {
    const user = userEvent.setup();
    render(<ProjectRequestForm />);

    await user.type(screen.getByLabelText(/Project name/), "Studio portal");
    await user.selectOptions(screen.getByLabelText(/Application type/), "Internal tool");
    await user.type(screen.getByLabelText(/Product description/), "Help the studio team coordinate bookings and follow-ups.");
    await user.type(screen.getByLabelText(/Target users/), "A small team of studio coordinators.");
    await user.click(screen.getByRole("button", { name: /Continue to Requirements/ }));
    await user.click(screen.getByRole("button", { name: "Back" }));

    expect(screen.getByLabelText(/Project name/)).toHaveValue("Studio portal");
    expect(screen.getByRole("heading", { name: "Project basics" })).toBeInTheDocument();
    expect(screen.getByText(/not saved or sent/i)).toBeInTheDocument();
  });
});
