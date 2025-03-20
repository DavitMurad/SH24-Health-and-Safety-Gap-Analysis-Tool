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

    // ✅ Ensure sessionStorage contains valid user & token
    sessionStorage.setItem(
      "user",
      JSON.stringify({ id: 1, username: "Admin", companyId: 12345 })
    );
    sessionStorage.setItem("token", "mockToken");

    // ✅ Correct API Fetch Mock
    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url = input.toString();
      console.log("🔍 Mocked fetch called with URL:", url); // Debugging

      if (url === "http://localhost:8080/api/evidence/point/12345/2.1/101") {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                evidenceId: 1,
                adminComment: "Sample text evidence for evaluation point...",
                evidenceFileUrl: "http://example.com/document.pdf",
                submittedAt: "2024-01-01T12:00:00Z",
                fileName: "document.pdf",
              },
            ]),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }

      console.error(`❌ Unmatched API request: ${url}`);
      return Promise.reject(new Error("Unknown API request"));
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // ✅ Test 1: Ensures Category & Evaluation Point Render Correctly
  test("renders category name and evaluation point correctly", async () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1/101"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId/:reportId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    try {
      await waitFor(() => {
        expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
      });
    } catch (error) {
      console.log("❌ Test failed, final screen output:");
      screen.debug();
      throw error;
    }

    expect(
      screen.getByText("View Evidence - Categoryname (Evaluation Point 2.1)")
    ).toBeInTheDocument();
  });

  // ✅ Test 2: Ensures API Data Displays Correctly
  test("displays text evidence from API response", async () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1/101"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId/:reportId"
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

  // ✅ Test 3: Checks File Download
  test("renders file list and triggers download correctly", async () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1/101"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId/:reportId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("document.pdf")).toBeInTheDocument();
    });

    // ✅ Mock anchor tag to prevent actual downloads in test
    const realAnchor = document.createElement("a");
    jest.spyOn(document, "createElement").mockImplementation((tag) => {
      return tag === "a" ? realAnchor : document.createElement(tag);
    });

    // ✅ Click the download button
    const downloadButton = await screen.findByRole("button", {
      name: /Download/i,
    });
    await userEvent.click(downloadButton);

    // ✅ Ensure download URL is correct
    expect(realAnchor.href).toBe(
      "http://localhost:8080/api/evidence/download/document.pdf"
    );
  });

  // ✅ Test 4: Checks Back Navigation
  test("clicking back button navigates to previous page", async () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1/101"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId/:reportId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    // ✅ Ensure "Loading..." disappears before proceeding
    try {
      await waitFor(() => {
        expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
      });
    } catch (error) {
      console.log("❌ Test failed, final screen output:");
      screen.debug(); // Debugging output
      throw error;
    }

    // ✅ Click back button
    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    // ✅ Ensure navigation was triggered
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});
