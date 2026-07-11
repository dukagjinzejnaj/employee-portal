import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import Absence from "@/pages/Absence";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe("Absence", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  function renderPage() {
    render(
      <Absence />
    );
  }

  function fillValidForm() {
    fireEvent.change(screen.getByLabelText("Type of absence*"), {
      target: { value: "Holidays" }
    });

    fireEvent.change(screen.getByLabelText("From*"), {
      target: { value: "2026-07-10" }
    });

    fireEvent.change(screen.getByLabelText("To*"), {
      target: { value: "2026-07-15" }
    });
  }

  it("shows validation errors for an empty form", async () => {
    renderPage();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Create absence"
      })
    );

    expect(
      await screen.findByText("Please select type of absence")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Start date is necessary")
    ).toBeInTheDocument();

    expect(
      screen.getByText("End date is necessary")
    ).toBeInTheDocument();
  });

  it("shows an error if end date is before start date", async () => {
    renderPage();

    fireEvent.change(screen.getByLabelText("Type of absence*"), {
      target: { value: "Holidays" }
    });

    fireEvent.change(screen.getByLabelText("From*"), {
      target: { value: "2026-07-20" }
    });

    fireEvent.change(screen.getByLabelText("To*"), {
      target: { value: "2026-07-10" }
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Create absence"
      })
    );

    expect(
      await screen.findByText("End date should not be before start date")
    ).toBeInTheDocument();
  });

  it("creates an absence", async () => {
    renderPage();
    fillValidForm();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Create absence"
      })
    );

    expect(
      await screen.findByText("Absence created.")
    ).toBeInTheDocument();

    const date = await screen.findByText("2026-07-10");
    const row = date.closest("tr");

    expect(row).toBeInTheDocument();

    expect(
      within(row!).getByText("Holidays")
    ).toBeInTheDocument();

    expect(
      within(row!).getByText("2026-07-10")
    ).toBeInTheDocument();

    expect(
      within(row!).getByText("2026-07-15")
    ).toBeInTheDocument();
  });

  it("deletes an absence", async () => {
    renderPage();
    fillValidForm();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Create absence"
      })
    );

    const date = await screen.findByText("2026-07-10");
    const row = date.closest("tr");

    expect(row).toBeInTheDocument();

    fireEvent.click(
      within(row!).getByLabelText("Action button")
    );

    expect(
      screen.getByText("Are you sure to delete it?")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Yes, delete it"
      })
    );

    await waitFor(() => {
      expect(
        screen.queryByText("2026-07-10")
      ).not.toBeInTheDocument();
    });
  });
});