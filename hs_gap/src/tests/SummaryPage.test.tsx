import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import SummaryPage from "../Component/SummaryPage";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => ({ year: "2023" }), // Simulating year parameter
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}));

describe("SummaryPage Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("redirects to login if user is not authenticated", async () => {
    sessionStorage.clear();

    render(
      <MemoryRouter>
        <SummaryPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });

  test("renders summary page elements correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", email: "test@example.com" })
    );

    render(
      <MemoryRouter>
        <SummaryPage />
      </MemoryRouter>
    );

    expect(screen.getByText("2023 Summary")).toBeInTheDocument();
    expect(screen.getByText("Download Summary")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Download Summary/i })
    ).toBeInTheDocument();
  });

  test("displays summary data for the selected year", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", email: "test@example.com" })
    );

    render(
      <MemoryRouter>
        <SummaryPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Policy")).toBeInTheDocument();
      expect(screen.getByText("Management")).toBeInTheDocument();
      expect(
        screen.getByText("Audit & Inspection Process")
      ).toBeInTheDocument();
    });

    // Check for score values
    expect(screen.getAllByText("21/50")[0]).toBeInTheDocument();
    expect(screen.getAllByText("22/50")[0]).toBeInTheDocument();
  });

  test("navigates to improvement details when clicking 'View'", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", email: "test@example.com" })
    );

    render(
      <MemoryRouter initialEntries={["/SummaryPage/2023"]}>
        <Routes>
          <Route path="/SummaryPage/:year" element={<SummaryPage />} />
        </Routes>
      </MemoryRouter>
    );

    // Wait for the summary table to render
    await waitFor(() => {
      expect(screen.getByText("2023 Summary")).toBeInTheDocument();
    });

    // Ensure the table contains valid data
    await waitFor(() => {
      expect(screen.getByText("Policy")).toBeInTheDocument(); // Check a row element
    });

    // Find all "View" links and ensure at least one exists
    const viewLinks = await screen.findAllByRole("link", { name: "View" });

    expect(viewLinks.length).toBeGreaterThan(0);

    // Click the first "View" link
    fireEvent.click(viewLinks[0]);

    await waitFor(() => {
      expect(viewLinks[0]).toHaveAttribute("href", "/improvement/1");
    });
  });

  test("logout button clears session and redirects to login", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "TestUser", email: "test@example.com" })
    );

    render(
      <MemoryRouter>
        <SummaryPage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("TestUser")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: "Logout" }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });

    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
