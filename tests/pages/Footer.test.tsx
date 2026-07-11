import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Footer from "@/components/footer/Footer";

describe("Footer", () => {
  it("displays the current year", () => {
    render(
      <Footer />
    );

    const currentYear = new Date().getFullYear();
    expect(
      screen.getByText(
        new RegExp(
          currentYear.toString()
        )
      )
    ).toBeInTheDocument();
  });

  it("contains the copyright notice", () => {
    render(
      <Footer />
    );

    expect(
      screen.getByText(
        /copyright/i
      )
    ).toBeInTheDocument();
  });
});