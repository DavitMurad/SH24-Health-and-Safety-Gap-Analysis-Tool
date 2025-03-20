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

    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", companyId: 1 })
    );
    sessionStorage.setItem("token", "mockToken");

    jest.spyOn(global, "fetch").mockImplementation((input) => {
      if (input.toString().includes("/api/companyreports/company/1/reports")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                year: 2024,
                companyId: 1,
                reportId: 101,
                title: "2024 Summary",
              },
              {
                year: 2023,
                companyId: 1,
                reportId: 102,
                title: "2023 Summary",
              },
              {
                year: 2022,
                companyId: 1,
                reportId: 103,
                title: "2022 Summary",
              },
            ]),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }
      return Promise.reject(new Error("Unknown API request"));
    });
  });

  test("redirects to login if no user is found", async () => {
    sessionStorage.clear(); // Simulates missing user session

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
    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
      expect(screen.getByText("Company 1")).toBeInTheDocument();
    });

    expect(screen.getByText("Past Reports")).toBeInTheDocument();
    expect(screen.getByText("2024 Summary")).toBeInTheDocument();
    expect(screen.getByText("2023 Summary")).toBeInTheDocument();
    expect(screen.getByText("2022 Summary")).toBeInTheDocument();
  });

  test("renders chart with correct data", async () => {
    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
      expect(screen.getByText("Company 1")).toBeInTheDocument();
    });

    const xAxisLabels = screen.getAllByText(/202[2-4]/);
    expect(xAxisLabels.length).toBeGreaterThanOrEqual(3);
  });

  test("logout button clears session and redirects", async () => {
    render(
      <MemoryRouter>
        <PastSummaries />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Company 1")).toBeInTheDocument();
    });

    const dropdownButton = screen.getByRole("button", { name: /TestUser/i });
    fireEvent.click(dropdownButton);

    const logoutButton = screen.getByRole("button", { name: /Logout/i });
    fireEvent.click(logoutButton);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });

    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
