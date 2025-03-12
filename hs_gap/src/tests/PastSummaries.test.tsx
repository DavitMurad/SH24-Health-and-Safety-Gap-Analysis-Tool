import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import PastSummaries from "../PastSummaries";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("PastSummaries", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.clear();
  });

  test("redirects to login if no user is found", async () => {
    sessionStorage.clear();

    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });

  test("renders UI components when user is authenticated", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", role: "ADMIN" })
    );

    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    expect(screen.getByText("Company 1")).toBeInTheDocument();
    expect(screen.getByText("Past Summary")).toBeInTheDocument();
    expect(screen.getByText("2024 Summary")).toBeInTheDocument();
    expect(screen.getByText("2023 Summary")).toBeInTheDocument();
    expect(screen.getByText("2022 Summary")).toBeInTheDocument();
  });

  test("renders chart with correct data", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", role: "ADMIN" })
    );

    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    const xAxisLabels = screen.getAllByText(/202[2-4]/);
    expect(xAxisLabels.length).toBeGreaterThanOrEqual(3);
  });

  test("logout button clears session and redirects", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", role: "ADMIN" })
    );

    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("Company 1")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });

    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
