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
import AppliedCompaniesPage from "../AppliedCompaniesPage";
import userEvent from "@testing-library/user-event";

// ✅ Mock `useNavigate`
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("AppliedCompaniesPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
    sessionStorage.clear();
  });

  test("redirects to login if no user session exists", async () => {
    sessionStorage.clear(); // Simulate logged-out state

    render(
      <MemoryRouter>
        <AppliedCompaniesPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });
  });

  test("renders AppliedCompaniesPage correctly with no pending applications", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [], // No pending applications
    });

    render(
      <MemoryRouter>
        <AppliedCompaniesPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    await waitFor(() =>
      expect(
        screen.getByText(/Applied Companies - Pending Approval/i)
      ).toBeInTheDocument()
    );
    expect(screen.getByText(/No pending applications/i)).toBeInTheDocument();
  });

  test("fetches and displays applied companies", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );

    const mockClients = [
      {
        id: 25,
        email: "xofik2400@btcours.com",
        username: "qinqging",
        phoneNumber: "12341231234",
        approved: false,
        company: {
          name: "companyyy",
          address: "Beith Street",
          website: "",
          slug: "companyyy",
          industry: "Technology (IT & Software)",
          companyEmail: "xofik24005@btcours.com",
          id: 9,
        },
      },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockClients,
    });

    render(
      <MemoryRouter>
        <AppliedCompaniesPage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("companyyy")).toBeInTheDocument()
    );
    expect(screen.getByText(/Beith Street/i)).toBeInTheDocument();
    expect(screen.getByText(/xofik2400@btcours.com/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Technology \(IT & Software\)/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Approve/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Reject/i })).toBeInTheDocument();
  });

  test("approving a client updates UI and shows popup", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mockToken");

    const mockClients = [
      {
        id: 25,
        email: "xofik24005@btcours.com",
        username: "qinqging",
        phoneNumber: "12341231234",
        approved: false,
        company: {
          name: "companyyy",
          address: "Beith Street",
          website: "",
          slug: "companyyy",
          industry: "Technology (IT & Software)",
          companyEmail: "xofik24005@btcours.com",
          id: 9,
        },
      },
    ];

    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
          ? input.toString()
          : input.url;

      if (url.includes("/api/client/applied")) {
        return Promise.resolve(
          new Response(JSON.stringify(mockClients), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          })
        );
      } else if (url.includes("/api/client/approve")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({ message: "Client approved successfully." }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            }
          )
        );
      }

      return Promise.reject(new Error(`Unmocked API request: ${url}`));
    });

    render(
      <MemoryRouter>
        <AppliedCompaniesPage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("companyyy")).toBeInTheDocument()
    );

    // ✅ Click Approve button
    await userEvent.click(screen.getByRole("button", { name: /Approve/i }));

    // ✅ Debug: Log the entire DOM after clicking "Approve"
    await waitFor(() => {
      console.log("DEBUG: Full DOM after clicking Approve:");
      screen.debug();
    });

    // ✅ Wait for the correct element (`popup-content` instead of `popup-overlay`)
    await waitFor(() => {
      const popup = screen.queryByTestId("popup-overlay");
      console.log("DEBUG: Popup visibility:", popup);
      expect(popup).toBeInTheDocument();
    });

    // ✅ Wait for the popup message inside the modal
    await waitFor(() => {
      expect(
        screen.getByText(/Client approved successfully./i)
      ).toBeInTheDocument();
    });

    // ✅ Ensure the "Approve" button changes to "Approved" and is disabled
    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Approved/i })).toBeDisabled();
    });
  });

  test("rejecting a client removes it from the list and shows popup", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mockToken");

    const mockClients = [
      {
        id: 25,
        email: "xofik24005@btcours.com",
        username: "qinqging",
        phoneNumber: "12341231234",
        approved: false,
        company: {
          name: "companyyy",
          address: "Beith Street",
          website: "",
          slug: "companyyy",
          industry: "Technology (IT & Software)",
          companyEmail: "xofik24005@btcours.com",
          id: 9,
        },
      },
    ];

    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => mockClients })
      .mockResolvedValueOnce({ ok: true });

    render(
      <MemoryRouter>
        <AppliedCompaniesPage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("companyyy")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Reject/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Client rejected and removed successfully./i)
      ).toBeInTheDocument();
      expect(screen.queryByText("companyyy")).not.toBeInTheDocument();
    });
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
        <AppliedCompaniesPage />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.queryByText(/Loading applied companies.../i)
      ).not.toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });

    expect(sessionStorage.getItem("user")).toBeNull();
  });
});
