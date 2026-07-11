import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import "@testing-library/jest-dom";
import Login from "@/pages/Login";

// Mock LoginLayout
vi.mock("@/layout/LoginLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const navigateMock = vi.fn();

const locationMock = {
  pathname: "/login",
  search: "",
  hash: "",
  key: "test",
  state: {
    from: {
      pathname: "/service-desk"
    }
  }
};

// Mock react Router
vi.mock("react-router", async () => {
  const actual = await vi.importActual<typeof import("react-router")>("react-router");

  return {
    ...actual,
    useNavigate: () => navigateMock,
    useLocation: () => locationMock
  }
});

describe("Login", () => {
  beforeEach(() => {
    localStorage.clear();
    navigateMock.mockClear();
  });

  function renderLogin() {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
  }

  it("shows validation errors when fields are empty", async () => {
    renderLogin();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Sign in"
      })
    );

    expect(
      await screen.findByText("Username is required.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Password is required.")
    ).toBeInTheDocument();
  });

  it("shows error with wrong credentials", async () => {
    renderLogin();

    fireEvent.change(screen.getByLabelText("Username"), {
      target: {
        value: "wrong"
      }
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: {
        value: "wrong123"
      }
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Sign in"
      })
    );

    expect(
      await screen.findByText("Invalid username or password.")
    ).toBeInTheDocument();
  });

  it("logs in with correct credentials", async () => {
    renderLogin();

    fireEvent.change(screen.getByLabelText("Username"), {
      target: {
        value: "Test"
      }
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: {
        value: "Portal123"
      }
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Sign in"
      })
    );

    expect(
      screen.getByText("Signing in...")
    ).toBeInTheDocument();

    await waitFor(
      () => {
        expect(
          localStorage.getItem("employeePortalAuth")
        ).toBe("true");

        expect(navigateMock).toHaveBeenCalledWith(
          "/service-desk",
          { replace: true }
        );
      },
      {
        timeout: 3000,
      }
    );
  });

  it("redirects if user is already authenticated", () => {
    localStorage.setItem("employeePortalAuth", "true");

    renderLogin();

    expect(
      screen.queryByRole("button", {
        name: "Sign in"
      })
    ).not.toBeInTheDocument();
  });
});