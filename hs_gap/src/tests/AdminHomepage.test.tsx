import React, { act } from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import AdminHomepage from "../AdminHomepage";

jest.mock("react-router-dom", () => {
  const actualReactRouterDom = jest.requireActual("react-router-dom");
  return {
    ...actualReactRouterDom,
    useNavigate: jest.fn(),
  };
});

let mockNavigate: jest.Mock;

describe("AdminHomepage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.clear();
    global.fetch = jest.fn();

    // Reset mockNavigate before each test
    mockNavigate = jest.fn();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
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

    // ✅ Add required fields: approved and reportId
    const mockCompanies = [
      {
        id: 1,
        name: "Company A",
        addedDate: "2024-01-15",
        hasSummary: true,
        approved: true, // ✅ Required for filtering
        reportId: 1, // ✅ Required for display
      },
      {
        id: 2,
        name: "Company B",
        addedDate: "2024-02-01",
        hasSummary: false,
        approved: true,
        reportId: null,
      },
    ];

    // ✅ Mock all required API endpoints
    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url = input.toString();
      console.log("🔍 Mocked fetch called for:", url);

      if (url.includes("/api/companies/with-status-v2")) {
        return Promise.resolve(
          new Response(JSON.stringify(mockCompanies), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          })
        );
      }

      if (url.includes("/api/companyreports/company")) {
        return Promise.resolve(
          new Response(JSON.stringify({ reportId: 1 }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          })
        );
      }

      return Promise.reject(new Error("Unhandled API call"));
    });

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    // ✅ Wait for initial data load
    await waitFor(() => {
      expect(screen.getByText(/Company Summaries/i)).toBeInTheDocument();
    });

    // ✅ Open dropdown using proper selectors
    const dropdownButton = screen.getByRole("button", { name: /Admin/i });
    await userEvent.click(dropdownButton);

    // ✅ Click "All Companies" in the dropdown
    const allCompaniesButton = await screen.findByRole("button", {
      name: /All Companies/i,
    });
    await userEvent.click(allCompaniesButton);

    // ✅ Wait for company list to render
    await waitFor(() => {
      expect(screen.getByText("Company A")).toBeInTheDocument();
      expect(screen.getByText("2024-01-15")).toBeInTheDocument();
    });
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
    // ✅ Ensure sessionStorage contains a token
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "Admin", role: "ADMIN" })
    );
    sessionStorage.setItem("token", "mock-token");

    // ✅ Mock fetch responses
    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
          ? input.toString()
          : input.url;

      if (url.includes("/api/companies")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                id: 1,
                name: "CompanyA",
                addedDate: "2024-01-15",
                hasSummary: true,
                approved: true, // ✅ Required to appear in popup
                reportId: null,
              },
              {
                id: 2,
                name: "CompanyB",
                addedDate: "2024-02-01",
                hasSummary: false,
                approved: true, // ✅ Required to appear in popup
                reportId: null,
              },
              {
                id: 3,
                name: "CompanyC",
                addedDate: "2024-02-05",
                hasSummary: false,
                approved: true, // ✅ Required to appear in popup
                reportId: null,
              },
            ]),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      } else if (url.includes("/api/companyreports/newReport")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              company: {
                id: 2,
                name: "CompanyB",
                addedDate: "2024-02-01",
                hasSummary: false,
              },
              report: { id: 101, title: "Report 101" },
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }
      return Promise.reject(new Error(`Unmocked API request: ${url}`));
    });

    render(
      <MemoryRouter>
        <AdminHomepage />
      </MemoryRouter>
    );

    // ✅ Ensure component renders
    await waitFor(() =>
      expect(screen.getByText(/Company Summaries/i)).toBeInTheDocument()
    );

    // ✅ Open the popup (wrapped in `act()`)
    // ✅ Use userEvent.click for proper async handling
    await userEvent.click(
      screen.getByRole("button", { name: /New Summary \+/i })
    );

    // ✅ Wait for popup to appear with timeout
    const popup = await screen.findByTestId(
      "popup-overlay",
      {},
      { timeout: 5000 }
    );
    // ✅ Ensure popup appears with companies
    expect(
      within(popup).getByText(/Select a Company for Gap Analysis/i)
    ).toBeInTheDocument();
    expect(within(popup).getByText("CompanyB")).toBeInTheDocument();
    expect(within(popup).getByText("CompanyC")).toBeInTheDocument();
    expect(within(popup).queryByText("CompanyA")).not.toBeInTheDocument();

    // ✅ Click "CompanyB" (wrapped in `act()`)
    await act(async () => {
      fireEvent.click(within(popup).getByText("CompanyB"));
    });

    // ✅ Debug navigation calls
    await waitFor(() => {
      console.log("✅ Mock Navigate Calls:", mockNavigate.mock.calls);
      expect(mockNavigate).toHaveBeenCalled();
    });

    // ✅ Ensure correct navigation path
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        expect.stringMatching(/^\/AdminCategories\/company\/CompanyB$/),
        expect.anything()
      );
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
