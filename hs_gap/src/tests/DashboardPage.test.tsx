import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import DashboardPage from "../DashboardPage";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));
beforeEach(() => {
  jest.restoreAllMocks();
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve([]),
    })
  ) as jest.Mock;
});

describe("DashboardPage", () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.restoreAllMocks();
  });

  test("redirects to login if no user session exists", () => {
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    );

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("displays the correct welcome message for logged-in users", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );
    sessionStorage.setItem("token", "fake-token");

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Welcome to your dashboard, JohnDoe!")
    ).toBeInTheDocument();
  });

  test("fetches, displays and direct to right categories", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );
    sessionStorage.setItem("token", "fake-token");

    const mockCategories = [
      { id: 1, categoryName: "Technology", slug: "technology" },
      { id: 2, categoryName: "Healthcare", slug: "healthcare" },
    ];

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockCategories),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Technology")).toBeInTheDocument();
      expect(screen.getByText("Healthcare")).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole("button", { name: "Technology" }));
    expect(mockNavigate).toHaveBeenCalledWith("/categories/technology");

    await userEvent.click(screen.getByRole("button", { name: "Healthcare" }));
    expect(mockNavigate).toHaveBeenCalledWith("/categories/healthcare");
  });

  test("direct to right page when view summary button is clicked", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );
    sessionStorage.setItem("token", "fake-token");

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    );

    expect(screen.getByText("View Summary")).toBeInTheDocument();

    const viewSummary = screen.getByRole("link", { name: /view summary/i });
    expect(viewSummary).toHaveAttribute("href", "/ClientSummaryPage");
  });

  test("opens dropdown menu and navigates correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );
    sessionStorage.setItem("token", "fake-token");

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    );

    const dropdownButton = screen.getByRole("button", { name: "JohnDoe" });
    await userEvent.click(dropdownButton);

    await waitFor(() => {
      expect(screen.getByText("Home Page")).toBeInTheDocument();
      expect(screen.getByText("Past Summaries")).toBeInTheDocument();
      expect(screen.getByText("Logout")).toBeInTheDocument();
    });

    const homepage = screen.getByRole("link", { name: /home page/i });
    expect(homepage).toHaveAttribute("href", "/OverallHomepage");

    const pastSummary = screen.getByRole("link", { name: /past summaries/i });
    expect(pastSummary).toHaveAttribute("href", "/PastSummaries");
  });

  test("handles logout correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );
    sessionStorage.setItem("token", "fake-token");

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("JohnDoe"));
    await userEvent.click(screen.getByText("Logout"));

    expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    expect(sessionStorage.getItem("token")).toBeNull();
  });
});
