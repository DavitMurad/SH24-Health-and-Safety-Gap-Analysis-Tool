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

describe("ClientSummaryPage Component", () => {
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
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter>
        <ClientSummaryPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Element No.")).toBeInTheDocument();
    expect(screen.getByText("GAP Element")).toBeInTheDocument();
    expect(screen.getByText("Improvement Details")).toBeInTheDocument();
    expect(screen.getByText("Total Score")).toBeInTheDocument();

    expect(screen.getByText("H&S Policy")).toBeInTheDocument();
    expect(screen.getAllByText("20/50")[0]).toBeInTheDocument();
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
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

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

    const viewLink = screen.getAllByText("View")[0];

    expect(viewLink).toHaveAttribute("href", "/ClientSummaryPage/H%26S-Policy");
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
