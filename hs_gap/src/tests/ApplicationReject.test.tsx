import React from "react";
import {
  render,
  screen,
  waitFor,
  fireEvent,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import ApplicationReject from "../ApplicationReject";

// ✅ Mock `useNavigate`
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("ApplicationReject", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
    sessionStorage.clear();
  });

  test("redirects to login if no user session exists", async () => {
    sessionStorage.clear(); // Simulate logged-out state

    render(
      <MemoryRouter>
        <ApplicationReject />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });
  });

  test("renders ApplicationReject page correctly with no rejected applications", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mockToken");

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    render(
      <MemoryRouter>
        <ApplicationReject />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.queryByText(/Loading rejected applications.../i)
      ).not.toBeInTheDocument()
    );

    expect(
      screen.getAllByText(/Rejected Applications/i).length
    ).toBeGreaterThan(0);

    const heading = screen.getByRole("heading", {
      name: /Rejected Applications/i,
    });
    const container = heading.closest("div");

    expect(container).not.toBeNull();

    expect(
      within(container as HTMLElement).getByText(/No rejected applications/i)
    ).toBeInTheDocument();
  });

  test("fetches and displays rejected clients", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mockToken");

    const mockClients = [
      {
        id: 33,
        email: "halile659@calmpros.com",
        username: "Qingqing Liu",
        phoneNumber: "1234567890",
        approved: false,
        rejectedAt: "2025-03-02T15:45:15.125034Z",
        company: {
          name: "test789",
          address: "Beith Street",
          website: "",
          slug: "test789",
          industry: "Retail & E-commerce",
          companyEmail: "halile6591@calmpros.com",
          id: 17,
        },
      },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockClients,
    });

    render(
      <MemoryRouter>
        <ApplicationReject />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("test789")).toBeInTheDocument()
    );
    expect(screen.getByText(/halile659@calmpros.com/i)).toBeInTheDocument();
    expect(screen.getByText(/Retail & E-commerce/i)).toBeInTheDocument();
    expect(screen.getByText(/Days Remaining:/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Reinstate/i })
    ).toBeInTheDocument();
  });

  test("reinstating a client updates UI and shows popup", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mockToken");

    const mockClients = [
      {
        id: 1,
        username: "JohnDoe",
        email: "john@example.com",
        phoneNumber: "1234567890",
        approved: false,
        rejectedAt: "2024-02-20T12:00:00Z",
        company: {
          name: "Company A",
          address: "123 Street",
          companyEmail: "company@example.com",
          website: "http://company.com",
          industry: "Tech",
        },
      },
    ];

    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => mockClients })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: "Client reinstated successfully." }),
      });

    render(
      <MemoryRouter>
        <ApplicationReject />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("Company A")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Reinstate/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Client reinstated successfully./i)
      ).toBeInTheDocument();
      expect(screen.queryByText("Company A")).not.toBeInTheDocument();
    });
  });

  test("computes days remaining correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    const today = new Date("2025-03-02");
    const rejectedDate = new Date("2025-03-02T15:45:15.125034Z");

    const mockClients = [
      {
        id: 33,
        email: "halile6591@calmpros.com",
        username: "Qingqing Liu",
        phoneNumber: "1234567890",
        approved: false,
        rejectedAt: rejectedDate.toISOString(),
        company: {
          name: "test789",
          address: "Beith Street",
          website: "",
          slug: "test789",
          industry: "Retail & E-commerce",
          companyEmail: "halile6591@calmpros.com",
          id: 17,
        },
      },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockClients,
    });

    render(
      <MemoryRouter>
        <ApplicationReject />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("test789")).toBeInTheDocument()
    );

    // ✅ Find "Days Remaining:" first
    const label = screen.getByText(/Days Remaining:/i);

    // ✅ Then find the actual number by searching within the same parent
    expect(label.closest("p")).toHaveTextContent("Days Remaining: 30");
  });

  test("logout button clears session and redirects", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    render(
      <MemoryRouter>
        <ApplicationReject />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.queryByText(/Loading rejected applications.../i)
      ).not.toBeInTheDocument()
    );

    const logoutButton = screen.getByRole("button", { name: /Logout/i });
    expect(logoutButton).toBeInTheDocument();

    fireEvent.click(logoutButton);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });

    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
