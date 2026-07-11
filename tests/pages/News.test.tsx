import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import News from "@/pages/News";

// Mock AuthenticatedLayout
vi.mock("@/layout/AuthenticatedLayout", () => ({
  default: ({
    children,
  }: {
    children: React.ReactNode;
  }) => (
    <>
      {children}
    </>
  ),
}));

// Mock react-pdf renderer
vi.mock("@react-pdf/renderer", async () => {
  const actual =
    await vi.importActual<
      typeof import("@react-pdf/renderer")
    >(
      "@react-pdf/renderer"
    );

  return {
    ...actual,
    Document: ({
      children,
    }: {
      children: React.ReactNode;
    }) => (
      <div>
        {children}
      </div>
    ),

    Page: ({
      children,
    }: {
      children: React.ReactNode;
    }) => (
      <div>
        {children}
      </div>
    ),

    Text: ({
      children,
    }: {
      children: React.ReactNode;
    }) => (
      <span>
        {children}
      </span>
    ),

    PDFDownloadLink: ({
      children,
    }: {
      children: (
        props: {
          loading: boolean;
        }
      ) => React.ReactNode;
    }) => (
      <div>
        {
          children({
            loading: false,
          })
        }
      </div>
    ),
  };
});

describe("News", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  function renderPage() {
    render(
      <News />
    );
  }

  function openCreateModal() {
    fireEvent.click(
      screen.getByRole(
        "button", { name: "Create news" }
      )
    );
  }

  function fillNewsForm() {
    fireEvent.change(
      screen.getByLabelText(
        "News title (maximum 250 characters)*"
      ),
      {
        target: { value: "Company Update" }
      }
    );

    fireEvent.change(
      screen.getByLabelText(
        "Author name (maximum 250 characters)*"
      ),
      {
        target: { value: "John Smith" }
      }
    );

    fireEvent.change(
      screen.getByLabelText(
        "Description (maximum 500 characters)*"
      ),
      {
        target: { value: "New company information available" }
      }
    );
  }

  it("shows validation errors for empty form", async () => {
    renderPage();
    openCreateModal();

    fireEvent.click(
      screen.getByRole(
        "button", {
          name: "Create"
        }
      )
    );

    expect(
      await screen.findByText("News title is required.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Author name is required.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Description is required.")
    ).toBeInTheDocument();
  });

  it("creates a news post", async () => {
    renderPage();
    openCreateModal();
    fillNewsForm();

    fireEvent.click(
      screen.getByRole(
        "button", {
          name: "Create"
        }
      )
    );

    expect(
      await screen.findByText("News post created.")
    ).toBeInTheDocument();

    expect(
      screen.getByRole(
        "button", {
          name: /Company Update/,
        }
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText("New company information available")
    ).toBeInTheDocument();
  });

  it("loads news posts from localStorage", async () => {
    localStorage.setItem(
      "newsPosts", JSON.stringify([
        {
          id: 1,
          title: "Saved News",
          author: "Admin",
          publishedAt: "2026-07-07",
          description: "Saved description"
        }
      ])
    );

    renderPage();

    expect(
      await screen.findByRole(
        "button", {
          name: /Saved News/
        }
      )
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByText("Saved description")
      ).toBeInTheDocument();
    });
  });

  it("filters news by search", async () => {
    localStorage.setItem(
      "newsPosts",
      JSON.stringify([
        {
          id: 1,
          title: "Company News",
          author: "Admin",
          publishedAt: "2026-07-07",
          description: "Company information"
        },
        {
          id: 2,
          title: "Holiday News",
          author: "Admin",
          publishedAt: "2026-07-07",
          description: "Holiday information"
        },
      ])
    );

    renderPage();

    fireEvent.change(
      screen.getByLabelText(
        "Search"
      ),
      {
        target: { value: "Company" }
      }
    );

    expect(
      screen.getByRole(
        "button", { name: /Company News/ }
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByRole(
        "button", { name: /Holiday News/ }
      )
    ).not.toBeInTheDocument();
  });

  it("deletes a news post", async () => {
    localStorage.setItem(
      "newsPosts", JSON.stringify([
        {
          id: 1,
          title: "Delete News",
          author: "Admin",
          publishedAt: "2026-07-07",
          description: "Remove this news"
        }
      ])
    );

    renderPage();

    const newsButton =
      await screen.findByRole(
        "button", { name: /Delete News/ }
      );

    fireEvent.click(newsButton);

    fireEvent.click(
      screen.getByRole(
        "button", { name: "Delete" }
      )
    );

    expect(
      screen.getByText("Are you sure to delete it?")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole(
        "button", { name: "Yes, delete it" }
      )
    );

    await waitFor(() => {
      expect(
        screen.queryByRole(
          "button", { name: /Delete News/ }
        )
      ).not.toBeInTheDocument();
    });
  });
});