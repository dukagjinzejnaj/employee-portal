import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { NavigationItems } from "@/components/data/NavigationItems";
import SubNavigation from "@/components/navigation/SubNavigation";

describe("SubNavigation", () => {
  const profile = {
    name: "John Doe",
    avatar: "/avatar.png",
  };

  const setMobileMenuOpen = vi.fn();
  const onLogout = vi.fn();

  function renderComponent(mobileMenuOpen = false) {
    render(
      <MemoryRouter>
        <SubNavigation
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          profile={profile}
          onLogout={onLogout}
        />
      </MemoryRouter>
    );
  }

  it("renders all navigation items", () => {
    renderComponent();

    NavigationItems.forEach((item) => {
      expect(
        screen.getByText(item.label)
      ).toBeInTheDocument();
    });
  });

  it("renders profile information", () => {
    renderComponent();

    expect(
      screen.getByText("John Doe")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Profile")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("John Doe")
    ).toBeInTheDocument();
  });

  it("toggles the mobile menu", () => {
    renderComponent(false);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Turn on navbar"
      })
    );

    expect(setMobileMenuOpen).toHaveBeenCalledWith(true);
  });

  it("closes the menu when a navigation link is clicked", () => {
    renderComponent(true);

    fireEvent.click(
      screen.getByText(NavigationItems[0].label)
    );

    expect(setMobileMenuOpen).toHaveBeenCalledWith(false);
  });

  it("closes the menu when profile settings is clicked", () => {
    renderComponent(true);

    fireEvent.click(
      screen.getByText("Profile settings")
    );

    expect(setMobileMenuOpen).toHaveBeenCalledWith(false);
  });

  it("calls logout and closes the menu", () => {
    renderComponent(true);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Sign out"
      })
    );

    expect(onLogout).toHaveBeenCalledTimes(1);
    expect(setMobileMenuOpen).toHaveBeenCalledWith(false);
  });
});