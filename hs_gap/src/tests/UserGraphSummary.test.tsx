import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import "@testing-library/jest-dom";
import UserGraphSummary from "../UserGraphSummary";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("UserGraphSummary", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);

    sessionStorage.setItem(
      "user",
      JSON.stringify({
        username: "TestUser",
        role: "CLIENT",
        email: "test@example.com",
        id: 1, // Ensure user ID is set
      })
    );
    sessionStorage.setItem("token", "mockToken");

    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };

    // ✅ Mock API response for fetching user company data
    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url = input.toString();
      console.log("🔍 Mocked fetch called with URL:", url); // Debugging

      if (url.includes("http://localhost:8080/api/client/1")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({ company: { id: 123 } }), // ✅ Ensure company ID exists
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }

      if (url.includes("http://localhost:8080/api/categories/details/123")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                categoryName: "Safety",
                totalScore: 30,
                scores: {
                  exceptional: 5,
                  good: 10,
                  basic: 8,
                  needsImprovement: 5,
                  unsatisfactory: 2,
                  total: 50,
                },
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

  test("redirects to login if user is not authenticated", () => {
    sessionStorage.clear();

    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("renders user information", async () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(
        screen.getByText("Performance Dashboard for TestUser")
      ).toBeInTheDocument();
    });
  });

  test("renders all graphs", async () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument();
    });

    expect(screen.getByText("Score Distribution")).toBeInTheDocument();
    expect(screen.getByText("Category Performance")).toBeInTheDocument();
  });

  test("navigates back when clicking back button", async () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("logs out and navigates to login page", () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(sessionStorage.getItem("user")).toBeNull();
    expect(sessionStorage.getItem("token")).toBeNull();

    expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
  });

  test("navigates to home page and past summaries", async () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument();
    });

    const homeLink = screen.getByRole("link", { name: /Dashboard/i });
    expect(homeLink).toHaveAttribute("href", "/DashboardPage");

    const pastSummariesLink = screen.getByRole("link", {
      name: /Past Summaries/i,
    });
    expect(pastSummariesLink).toHaveAttribute("href", "/PastSummaries");

    fireEvent.click(homeLink);
    fireEvent.click(pastSummariesLink);
  });
});
