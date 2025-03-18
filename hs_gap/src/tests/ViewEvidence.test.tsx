import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import ViewEvidence from "../ViewEvidence";
import userEvent from "@testing-library/user-event";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("ViewEvidence", () => {
  const mockNavigate = jest.fn();
  const mockUser = { companyId: "12345" };

  beforeEach(() => {
    jest.clearAllMocks();
    (require("react-router-dom").useNavigate as jest.Mock).mockReturnValue(
      mockNavigate
    );

    // Mock sessionStorage
    Object.defineProperty(window, "sessionStorage", {
      value: {
        getItem: jest.fn((key) =>
          key === "user" ? JSON.stringify(mockUser) : null
        ),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });

    // Mock fetch API
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              evidenceId: 1,
              adminComment: "Sample text evidence for evaluation point...",
              evidenceFileUrl: "/files/document.pdf",
              submittedAt: "2024-01-01T12:00:00Z",
              fileName: "document.pdf",
            },
          ]),
      })
    ) as jest.Mock;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders category name and evaluation point correctly", async () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/Health%20&%20Safety/1.1"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(
      screen.getByText(/View Evidence - Health & Safety/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/\(Evaluation Point 1.1\)/i)).toBeInTheDocument();
  });

  test("displays text evidence from API response", async () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("Sample text evidence for evaluation point...")
      ).toBeInTheDocument();
    });
  });

  test("renders file list and triggers download correctly", async () => {
    // Mock fetch to return properly structured data
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              evidenceId: 1,
              adminComment: "Sample comment",
              evidenceFileUrl: "http://example.com/document.pdf",
              submittedAt: "2023-10-01",
            },
          ]),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    // Wait for file name to appear
    await waitFor(() => {
      expect(screen.getByText("document.pdf")).toBeInTheDocument();
    });

    // Create a real anchor element for mocking
    const mockAnchor = document.createElement("a");
    jest.spyOn(mockAnchor, "click").mockImplementation(() => {}); // Spy on click

    // Manually override createElement only for "a"
    const originalCreateElement = document.createElement.bind(document);
    jest.spyOn(document, "createElement").mockImplementation((tagName) => {
      if (tagName === "a") {
        return mockAnchor;
      }
      return originalCreateElement(tagName); // Call original for non-"a" elements
    });

    // Ensure button exists
    const downloadButton = await screen.findByRole("button", {
      name: /Download/i,
    });
    expect(downloadButton).toBeInTheDocument();

    // Click button
    await userEvent.click(downloadButton);

    // Ensure the expected URL is set
    expect(mockAnchor.href).toBe(
      "http://localhost:8080/api/evidence/download/document.pdf"
    );

    // Ensure click event was triggered
    expect(mockAnchor.click).toHaveBeenCalled();
  });

  test("clicking back button navigates to previous page", async () => {
    render(
      <MemoryRouter>
        <ViewEvidence />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});
