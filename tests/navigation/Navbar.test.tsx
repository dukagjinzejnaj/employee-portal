import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import "@testing-library/jest-dom";
import Navbar from "@/components/navigation/Navbar";

// Mock react router
const navigateMock = vi.fn();

vi.mock("react-router", async () => {
  const actual =
    await vi.importActual<typeof import("react-router")>("react-router");

  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

// Mock subnavigation
vi.mock("@/components/navigation/SubNavigation", () => ({
  default: () => (
    <div data-testid="sub-navigation">
      SubNavigation
    </div>
  ),
}));

// Mock icon
vi.mock("@/assets/icon.ico", () => ({
  default: "/icon.ico",
}));

describe("Navbar", () => {
  beforeEach(() => {
    localStorage.clear();
    navigateMock.mockClear();
  });

  function renderNavbar() {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
  }

  it("renders the employee portal title", () => {
    renderNavbar();

    expect(
      screen.getByText("Employee Portal")
    ).toBeInTheDocument();
  });


  it("renders the default profile", () => {
    renderNavbar();

    expect(
      screen.getAllByAltText("Max Muster").length
    ).toBeGreaterThan(0);
  });


  it("loads the profile from localStorage", async () => {
    localStorage.setItem(
      "profile-settings",
      JSON.stringify({
        name: "John Doe",
        avatar: "/john.png",
      })
    );

    renderNavbar();

    expect(
      screen.getAllByAltText("John Doe").length
    ).toBeGreaterThan(0);

    expect(
      screen.getByText("User: John Doe")
    ).toBeInTheDocument();
  });


  it("opens the dropdown", () => {
    renderNavbar();

    const buttons = screen.getAllByRole("button");

    fireEvent.click(buttons[0]);

    expect(
      screen.getByText("User: Max Muster")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Profile settings")
    ).toBeInTheDocument();
  });


  it("logs out from the dropdown", () => {
    localStorage.setItem(
      "employeePortalAuth",
      "true"
    );

    renderNavbar();

    const buttons = screen.getAllByRole("button");

    fireEvent.click(buttons[0]);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Sign out"
      })
    );

    expect(
      localStorage.getItem("employeePortalAuth")
    ).toBeNull();

    expect(navigateMock).toHaveBeenCalledWith(
      "/login"
    );
  });
});