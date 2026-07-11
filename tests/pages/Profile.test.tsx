import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Profile from "@/pages/Profile";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

class MockFileReader {
  result = "data:image/png;base64,TEST_IMAGE";

  onload: (() => void) | null = null;

  readAsDataURL() {
    this.onload?.();
  }
}

vi.stubGlobal("FileReader", MockFileReader);

describe("Profile", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saves profile name and image to localStorage", () => {
    render(<Profile />);

    fireEvent.change(screen.getByLabelText(/display name/i), {
      target: {
        value: "John Doe"
      }
    });

    const file = new File(["dummy"], "avatar.png", {
      type: "image/png"
    });

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    fireEvent.change(fileInput, {
      target: {
        files: [file]
      }
    });

    // Save
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    const saved = JSON.parse(
      localStorage.getItem("profile-settings")!
    );

    expect(saved).toEqual({
      name: "John Doe",
      avatar: "data:image/png;base64,TEST_IMAGE"
    });
  });
});