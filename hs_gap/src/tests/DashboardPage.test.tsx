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

  test("fetches and displays categories", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );
    sessionStorage.setItem("token", "fake-token");

    const mockCategories = [
      { id: 1, categoryName: "Tech", slug: "tech" },
      { id: 2, categoryName: "Health", slug: "health" },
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
      expect(screen.getByText("Tech")).toBeInTheDocument();
      expect(screen.getByText("Health")).toBeInTheDocument();
    });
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
