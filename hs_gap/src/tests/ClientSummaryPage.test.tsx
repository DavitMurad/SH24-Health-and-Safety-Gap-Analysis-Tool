import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import ClientSummaryPage from "../ClientSummaryPage";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => ({ companyId: "6", reportId: "12345" }), // Add URL params
}));

describe("ClientSummaryPage", () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.restoreAllMocks();
  });

  test("redirects to login if no user session exists", () => {
    render(
      <MemoryRouter>
        <ClientSummaryPage />
      </MemoryRouter>
    );

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("displays the correct username from session storage", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter>
        <ClientSummaryPage />
      </MemoryRouter>
    );

    expect(await screen.findByText("JohnDoe")).toBeInTheDocument();
  });

  test("renders the summary table correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT", companyId: 6 })
    );

    // Mock fetch with correct endpoint
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              categoryName: "H&S Policy",
              overallCategoryScore: 2,
              points: [
                {
                  pointId: "1.1",
                  title: "Gap in Policy",
                  improvementActions: [
                    { description: "Update the policy annually." },
                  ],
                },
              ],
            },
          ]),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter initialEntries={["/company/6/report/12345/summary"]}>
        <Routes>
          <Route
            path="/company/:companyId/report/:reportId/summary"
            element={<ClientSummaryPage />}
          />
        </Routes>
      </MemoryRouter>
    );

    // ✅ Wait for API response to load the data
    await waitFor(() => {
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument();
      expect(screen.getByText("Category")).toBeInTheDocument();
      expect(screen.getByText("Total Score")).toBeInTheDocument();
    });

    // Verify table content
    expect(screen.getByText("Category")).toBeInTheDocument();
    expect(screen.getByText("Improvement Details")).toBeInTheDocument();
    expect(screen.getByText("Total Score")).toBeInTheDocument();
    expect(screen.getByText("H&S Policy")).toBeInTheDocument();
    expect(screen.getByText("See Improvement Actions")).toBeInTheDocument();
  });

  test("navigates correctly using the back arrow", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter>
        <ClientSummaryPage />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByTestId("back-button"));

    expect(mockNavigate).toHaveBeenCalledWith("/DashboardPage");
  });

  test("navigates to View Graph page when 'View Graph' button is clicked", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter>
        <ClientSummaryPage />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("View Graph"));

    expect(mockNavigate).toHaveBeenCalledWith("/UserGraphSummary/12345");
  });

  test("navigates to Improvement Details page when clicking a view link", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT", companyId: 6 })
    );
    sessionStorage.setItem("reportId", "101");

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              categoryName: "H&S Policy",
              overallCategoryScore: 2,
              points: [
                {
                  pointId: "1.1",
                  title: "Gap in Policy",
                  improvementActions: [
                    { description: "Update the policy annually." },
                  ],
                },
              ],
            },
          ]),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<ClientSummaryPage />} />
          <Route
            path="/ClientSummaryPage/H%26S-Policy"
            element={<div>Improvement Details Page</div>}
          />
        </Routes>
      </MemoryRouter>
    );

    // ✅ Wait for the table to fully render
    await waitFor(() => {
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument();
      expect(screen.getByText("See Improvement Actions")).toBeInTheDocument();
    });

    const viewLink = screen.getByText("See Improvement Actions");

    expect(viewLink).toHaveAttribute(
      "href",
      "/ClientImprovementDetail/HandS%20Policy"
    );
  });

  test("handles logout and redirects to login", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter>
        <ClientSummaryPage />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("JohnDoe"));

    await userEvent.click(screen.getByText("Logout"));

    expect(mockNavigate).toHaveBeenCalledWith("/login");
    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
