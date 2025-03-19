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
    // ✅ Store BOTH companyId and reportId in sessionStorage
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT", companyId: 6 })
    );
    sessionStorage.setItem("reportId", "12345"); // ✅ Ensure reportId exists

    // ✅ Mock fetch to return valid summary data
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
        <ClientSummaryPage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument()
    );

    // ✅ Ensure the correct summary table headers exist
    expect(screen.getByText("Category")).toBeInTheDocument();
    expect(screen.getByText("Improvement Details")).toBeInTheDocument();
    expect(screen.getByText("Total Score")).toBeInTheDocument();

    // ✅ Ensure the correct summary content exists
    expect(screen.getByText("H&S Policy")).toBeInTheDocument();
    expect(screen.getByText("Gap in Policy")).toBeInTheDocument();
    expect(screen.getByText("Update the policy annually.")).toBeInTheDocument();

    // ✅ Verify correct API request was made
    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:8080/api/companyreports/company/6/report/12345/summary",
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: expect.any(String),
        }),
      })
    );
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

    expect(mockNavigate).toHaveBeenCalledWith("/UserGraphSummary");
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

    await waitFor(() =>
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument()
    );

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
