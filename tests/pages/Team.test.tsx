import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Team from "@/pages/Team";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({
    children,
    title,
  }: {
    children: React.ReactNode;
    title: string;
  }) => (
    <div data-testid="authenticated-layout">
      <h1>{title}</h1>
      {children}
    </div>
  ),
}));

// Mock team members
vi.mock("@/components/data/TeamMembers", () => ({
  TeamMembers: [
    {
      name: "Max Mustermann",
      role: "Developer",
      department: "IT",
      email: "max@example.com",
      phone: "+41 79 111 11 11",
      icon: "icon-max"
    },
    {
      name: "Erika Muster",
      role: "Project Manager",
      department: "Management",
      email: "erika@example.com",
      phone: "+41 79 222 22 22",
      icon: "icon-erika"
    }
  ],
}));

describe("Team", () => {
  it("renders the authenticated layout", () => {
    render(
      <Team />
    );

    expect(screen.getByTestId("authenticated-layout")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Team" })
    ).toBeInTheDocument();
  });

  it("renders all team members", () => {
    render(
      <Team />
    );

    expect(screen.getByText("Max Mustermann")).toBeInTheDocument();
    expect(screen.getByText("Erika Muster")).toBeInTheDocument();
  });

  it("renders roles", () => {
    render(
      <Team />
    );

    expect(screen.getByText("Developer")).toBeInTheDocument();
    expect(screen.getByText("Project Manager")).toBeInTheDocument();
  });

  it("renders departments", () => {
    render(
      <Team />
    );

    expect(screen.getByText(/IT/)).toBeInTheDocument();
    expect(screen.getByText(/Management/)).toBeInTheDocument();
  });

  it("renders email addresses", () => {
    render(
      <Team />
    );

    expect(screen.getByText("max@example.com")).toBeInTheDocument();
    expect(screen.getByText("erika@example.com")).toBeInTheDocument();
  });

  it("renders phone numbers", () => {
    render(
      <Team />
    );

    expect(screen.getByText("+41 79 111 11 11")).toBeInTheDocument();
    expect(screen.getByText("+41 79 222 22 22")).toBeInTheDocument();
  });

  it("renders one card for each team member", () => {
    const { container } = render(
      <Team />
    );

    const cards = container.querySelectorAll(".card");
    expect(cards).toHaveLength(2);
  });
});