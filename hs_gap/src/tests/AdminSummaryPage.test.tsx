import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate, useParams } from "react-router-dom";
import "@testing-library/jest-dom";
import AdminSummaryPage from "../AdminSummaryPage";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
  useParams: jest.fn(),
}));

describe("AdminSummaryPage", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useParams as jest.Mock).mockReturnValue({ companyName: "Test Company" });

    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "AdminUser", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mockToken");
  });

  test("renders company name and user details", async () => {
    render(
      <MemoryRouter>
        <AdminSummaryPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Test Company")).toBeInTheDocument();

    expect(screen.getByText("AdminUser")).toBeInTheDocument();
  });

  test("renders category table and displays scores", async () => {
    render(
      <MemoryRouter>
        <AdminSummaryPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Exceptional Compliance/i)).toBeInTheDocument();
    expect(screen.getByText(/Good Compliance/i)).toBeInTheDocument();
    expect(screen.getByText(/Basic Compliance/i)).toBeInTheDocument();
    expect(screen.getByText(/Needs Improvement/i)).toBeInTheDocument();
    expect(screen.getByText(/Unsatisfactory/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Score/i)).toBeInTheDocument();

    expect(screen.getByText("H&S Policy")).toBeInTheDocument();
  });

  test("navigates back to admin homepage when clicking back button", async () => {
    render(
      <MemoryRouter>
        <AdminSummaryPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId("back"));

    expect(mockNavigate).toHaveBeenCalledWith("/adminhomepage");
  });

  test("allows switching between Overall Score and Graphs tabs", async () => {
    render(
      <MemoryRouter>
        <AdminSummaryPage />
      </MemoryRouter>
    );

    expect(screen.getByRole("button", { name: /Overall Score/i })).toHaveClass(
      "active"
    );

    fireEvent.click(screen.getByRole("button", { name: /Graphs/i }));

    expect(screen.getByRole("button", { name: /Graphs/i })).toHaveClass(
      "active"
    );
  });

  test("triggers logout and navigates to login page", async () => {
    render(
      <MemoryRouter>
        <AdminSummaryPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /logout/i }));

    expect(sessionStorage.getItem("user")).toBeNull();
    expect(sessionStorage.getItem("token")).toBeNull();

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
