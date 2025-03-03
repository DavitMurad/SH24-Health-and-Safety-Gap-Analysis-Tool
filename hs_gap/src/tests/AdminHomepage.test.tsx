import React from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import AdminHomepage from "../AdminHomepage";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("AdminHomepage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
    sessionStorage.clear();
  });

  test("renders AdminHomepage elements", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Company Summaries/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Search company by full name...")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /New Summary \+/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Applied Companies/i })
    ).toBeInTheDocument();
  });

  test("redirects to login if no user session exists", async () => {
    sessionStorage.clear();

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });
  });

  test("fetches and displays companies", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    const mockCompanies = [
      { id: 1, name: "Company A", addedDate: "2024-01-15", hasSummary: true },
      { id: 2, name: "Company B", addedDate: "2024-02-01", hasSummary: false },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCompanies,
    });

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("Admin"));
    await userEvent.click(
      screen.getByRole("button", { name: /All Companies/i })
    );

    await waitFor(() =>
      expect(screen.getByText("Company A")).toBeInTheDocument()
    );
    expect(screen.getByText("Company B")).toBeInTheDocument();
  });

  test("search function filters correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    const mockCompanies = [
      { id: 1, name: "Company A", addedDate: "2024-01-15", hasSummary: true },
      { id: 2, name: "Company B", addedDate: "2024-02-01", hasSummary: false },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCompanies,
    });

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    await userEvent.type(
      screen.getByPlaceholderText("Search company by full name..."),
      "Company A"
    );

    await waitFor(() =>
      expect(screen.getByText("Company A")).toBeInTheDocument()
    );
    expect(screen.queryByText("Company B")).not.toBeInTheDocument();
  });

  test("renders logo when no search is active", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText(/Company Summaries/i)).toBeInTheDocument()
    );

    const logo = screen.getAllByRole("img", { name: /logo/i })[1];
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/image/Logo.png");
  });

  test("New Summary button opens the popup and clicking a company navigates to AdminCategories", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    const mockCompanies = [
      { id: 1, name: "Company A", addedDate: "2024-01-15", hasSummary: true },
      { id: 2, name: "Company B", addedDate: "2024-02-01", hasSummary: false },
      { id: 3, name: "Company C", addedDate: "2024-02-05", hasSummary: false },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCompanies,
    });

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText(/Company Summaries/i)).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /New Summary \+/i }));

    const popup = await screen.findByTestId("popup-overlay");
    expect(
      within(popup).getByText(/Select a Company for Gap Analysis/i)
    ).toBeInTheDocument();

    expect(within(popup).getByText("Company B")).toBeInTheDocument();
    expect(within(popup).getByText("Company C")).toBeInTheDocument();
    expect(within(popup).queryByText("Company A")).not.toBeInTheDocument();

    fireEvent.click(within(popup).getByText("Company B"));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/AdminCategories", {
        state: { company: mockCompanies[1] },
      });
    });
  });

  test("logout button clears session and redirects", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <AdminHomepage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText(/Company Summaries/i)).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });

    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
