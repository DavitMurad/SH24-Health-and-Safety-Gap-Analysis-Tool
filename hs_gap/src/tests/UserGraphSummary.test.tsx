import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import "@testing-library/jest-dom";
import UserGraphSummary from "../UserGraphSummary";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("UserGraphSummary Component", () => {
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
      })
    );
    sessionStorage.setItem("token", "mockToken");
    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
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
      expect(
        screen.getByText("User Graph Summary Page for TestUser")
      ).toBeInTheDocument();
    });
  });

  test("renders all graphs", async () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    expect(screen.getByText("Score Distribution")).toBeInTheDocument();
    expect(screen.getByText("Performance Metrics")).toBeInTheDocument();
    expect(screen.getByText("Progress Over Time")).toBeInTheDocument();
  });

  test("navigates back when clicking back button", () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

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

  test("navigates to home page and past summaries", () => {
    render(
      <MemoryRouter>
        <UserGraphSummary />
      </MemoryRouter>
    );

    const homeLink = screen.getByRole("link", { name: /Home Page/i });
    expect(homeLink).toHaveAttribute("href", "/OverallHomepage");

    const pastSummariesLink = screen.getByRole("link", {
      name: /Past Summaries/i,
    });
    expect(pastSummariesLink).toHaveAttribute("href", "/PastSummaries");

    fireEvent.click(homeLink);
    fireEvent.click(pastSummariesLink);
  });
});
