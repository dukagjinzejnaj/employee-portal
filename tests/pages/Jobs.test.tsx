import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Jobs from "@/pages/Jobs";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({
    children,
  }: {
    children: React.ReactNode;
  }) => <>{children}</>,
}));

// Mock react-pdf renderer
vi.mock("@react-pdf/renderer", () => ({
  Document: ({
    children,
  }: {
    children: React.ReactNode;
  }) => <div>{children}</div>,

  Page: ({
    children,
  }: {
    children: React.ReactNode;
  }) => <div>{children}</div>,

  Text: ({
    children,
  }: {
    children: React.ReactNode;
  }) => <span>{children}</span>,

  PDFDownloadLink: ({
    children,
  }: {
    children: (props: {
      loading: boolean;
    }) => React.ReactNode;
  }) => (
    <div>
      {children({
        loading: false,
      })}
    </div>
  ),

  StyleSheet: {
    create: (styles: unknown) => styles,
  },
}));

describe("Jobs", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  function renderPage() {
    render(
      <Jobs />
    );
  }

  function openCreateModal() {
    fireEvent.click(
      screen.getByRole("button", { name: "Create job" })
    );
  }

  function fillJobForm() {
    fireEvent.change(
      screen.getByLabelText("Job title (maximum 250 characters)*"), {
        target: {value: "Frontend Developer" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Area (maximum 250 characters)*"), {
        target: { value: "IT" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Place (maximum 250 characters)*"), {
        target: { value: "Zurich" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Description (maximum 500 characters)*"), {
        target: { value: "Develop React applications" }
      }
    );
  }

  it("shows validation error at empty form", async () => {
    renderPage();
    openCreateModal();

    fireEvent.click(
        screen.getByRole("button", { name: "Create" })
    );

    expect(
      await screen.findByText("Job title is required.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Area is required.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Place is required.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Description is required.")
    ).toBeInTheDocument();
  });

  it("creates a job", async () => {
    renderPage();
    openCreateModal();
    fillJobForm();

    fireEvent.click(
      screen.getByRole("button", { name: "Create" })
    );

    expect(
      await screen.findByText("Job advertisement created.")
    ).toBeInTheDocument();

    const jobButtons = screen.getAllByRole("button", { name: /Frontend Developer/ });

    expect(
      jobButtons.length
    ).toBe(1);

    expect(
      screen.getByText("Develop React applications")
    ).toBeInTheDocument();
  });

  it("loads jobs from localStorage", async () => {
    localStorage.setItem(
      "jobs", JSON.stringify([
        {
          id: 1,
          title: "Backend Developer",
          department: "IT",
          location: "Bern",
          description: "Create backend services"
        }
      ])
    );

    renderPage();

    const job = await screen.findByRole("button", { name: /Backend Developer/ });
    expect(job).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByText("Create backend services")
      ).toBeInTheDocument();
    });
  });

  it("searches jobs", async () => {
    localStorage.setItem(
      "jobs", JSON.stringify([
        {
          id: 1,
          title: "Frontend Developer",
          department: "IT",
          location: "Zurich",
          description: "React development",
        },
        {
          id: 2,
          title: "HR Manager",
          department: "HR",
          location: "Bern",
          description: "HR work"
        },
      ])
    );

    renderPage();

    fireEvent.change(
      screen.getByLabelText("Search"), {
        target: { value: "Frontend" }
      }
    );

    expect(
      screen.getByRole("button", { name: /Frontend Developer/ })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", { name: /HR Manager/ })
    ).not.toBeInTheDocument();
  });

  it("deletes a job", async () => {
    localStorage.setItem(
      "jobs", JSON.stringify([
        {
          id: 1,
          title: "Delete Job",
          department: "IT",
          location: "Bern",
          description: "Remove this job",
        }
      ])
    );

    renderPage();

    const jobButton = await screen.findByRole("button", { name: /Delete Job/ });

    fireEvent.click(jobButton);

    fireEvent.click(
      screen.getByRole("button", { name: "Delete" })
    );

    expect(
      screen.getByText("Are you sure to delete it?")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Yes, delete it" })
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: /Delete Job/ })
      ).not.toBeInTheDocument();
    });
  });
});