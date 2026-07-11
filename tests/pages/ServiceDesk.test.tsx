import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import ServiceDesk from "@/pages/ServiceDesk";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

describe("ServiceDesk", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  function renderServiceDesk() {
    render(
      <ServiceDesk />
    );
  }

  function fillValidTicket() {
    fireEvent.change(
      screen.getByLabelText("Subject*"), {
        target: { value: "Laptop problem" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Category*"), {
        target: { value: "Hardware" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Priority*"), {
        target: { value: "High" }
      }
    );
  }

  it("shows validation error at empty form", async () => {
    renderServiceDesk();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Create ticket"
      })
    );

    expect(
      await screen.findByText("Subject is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Select category")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Select priority")
    ).toBeInTheDocument();
  });

  it("creates a ticket", async () => {
    renderServiceDesk();
    fillValidTicket();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Create ticket"
      })
    );

    expect(
      await screen.findByText("Ticket successfully created.")
    ).toBeInTheDocument();

    const row = screen.getByText("Laptop problem").closest("tr");

    expect(row).toBeInTheDocument();

    expect(
      within(row!).getByText("Hardware")
    ).toBeInTheDocument();

    expect(
      within(row!).getByText("High")
    ).toBeInTheDocument();
  });

  it("loads tickets from localStorage", async () => {
    localStorage.setItem(
      "tickets", JSON.stringify([
        {
          id: 1,
          subject: "Existing ticket",
          category: "Software",
          priority: "Medium",
          description: "Existing problem",
          createdAt: "07.07.2026"
        }
      ])
    );

    renderServiceDesk();

    const row = await screen.findByText("Existing ticket");
    expect(row).toBeInTheDocument();
    
    const tableRow = row.closest("tr");
    expect(tableRow).toBeInTheDocument();
    expect(within(tableRow!).getByText("Software")).toBeInTheDocument();

    expect(
      within(tableRow!).getByText("Medium")
    ).toBeInTheDocument();

  });

  it("deletes a ticket", async () => {
    localStorage.setItem(
      "tickets", JSON.stringify([
        {
          id: 1,
          subject: "Delete ticket",
          category: "Hardware",
          priority: "High",
          description: "Remove this ticket",
          createdAt: "07.07.2026"
        }
      ])
    );

    renderServiceDesk();

    expect(
      await screen.findByText("Delete ticket")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Action button"));

    expect(
      screen.getByText("Are you sure to delete it?"))
    .toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Yes, delete it"
      })
    );

    await waitFor(() => {
      expect(
        screen.queryByText("Remove this ticket")
      ).not.toBeInTheDocument()
    });
  });
});