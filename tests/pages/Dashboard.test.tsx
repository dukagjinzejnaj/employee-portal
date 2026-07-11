import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import "@testing-library/jest-dom";
import Dashboard from "@/pages/Dashboard";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

describe("Dashboard", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  function renderPage() {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
  }

  it("shows empty state when localStorage is empty", () => {
    renderPage();

    expect(
      screen.getByText("No jobs available.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No news available.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No tickets available.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No absences available.")
    ).toBeInTheDocument();
  });

  it("loads data from localStorage", () => {
    localStorage.setItem(
      "jobs", JSON.stringify([
        {
          id: 1,
          title: "Frontend Developer",
          department: "IT",
          location: "Bern"
        }
      ])
    );

    localStorage.setItem(
      "newsPosts", JSON.stringify([
        {
          id: 1,
          title: "Summer Event",
          author: "Admin",
          publishedAt: "2026-07-09"
        }
      ])
    );

    localStorage.setItem(
      "tickets", JSON.stringify([
        {
          id: 1,
          subject: "Printer",
          category: "Hardware",
          priority: "High"
        }
      ])
    );

    localStorage.setItem(
      "absences", JSON.stringify([
        {
          id: 1,
          type: "Holidays",
          startDate: "2026-07-10",
          endDate: "2026-07-15"
        }
      ])
    );

    renderPage();

    expect(
      screen.getByText("Frontend Developer")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Summer Event")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Printer")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Holidays")
    ).toBeInTheDocument();
  });

  it("shows only the first three jobs", () => {
    localStorage.setItem(
      "jobs", JSON.stringify([
        { id: 1, title: "Job 1", department: "IT", location: "Bern" },
        { id: 2, title: "Job 2", department: "IT", location: "Bern" },
        { id: 3, title: "Job 3", department: "IT", location: "Bern" },
        { id: 4, title: "Job 4", department: "IT", location: "Bern" }
      ])
    );

    renderPage();

    expect(screen.getByText("Job 1")).toBeInTheDocument();
    expect(screen.getByText("Job 2")).toBeInTheDocument();
    expect(screen.getByText("Job 3")).toBeInTheDocument();

    expect(
      screen.queryByText("Job 4")
    ).not.toBeInTheDocument();
  });

  it("shows all navigation links", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: "Jobs" })
    ).toHaveAttribute(
      "href", "/jobs"
    );

    expect(
      screen.getByRole("link", { name: "News" })
    ).toHaveAttribute(
      "href", "/news"
    );

    expect(
      screen.getByRole("link", { name: "Service Desk Tickets" })
    ).toHaveAttribute(
      "href", "/service-desk"
    );

    expect(
      screen.getByRole("link", { name: "Absences" })
    ).toHaveAttribute(
      "href", "/absence"
    );
  });

  it("shows the priority badge", () => {
    localStorage.setItem(
      "tickets", JSON.stringify([
        {
          id: 1,
          subject: "VPN",
          category: "Network",
          priority: "High"
        }
      ])
    );

    renderPage();

    expect(
      screen.getByText("High")
    ).toBeInTheDocument();
  });
});