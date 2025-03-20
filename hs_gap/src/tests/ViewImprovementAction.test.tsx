import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  MemoryRouter,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";
import "@testing-library/jest-dom";
import ViewImprovementAction from "../ViewImprovementAction";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
  useLocation: jest.fn(),
  useParams: jest.fn(),
}));

describe("ViewImprovementAction", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useParams as jest.Mock).mockReturnValue({
      categoryName: "Test Category",
      id: "1.1",
    });
    (useLocation as jest.Mock).mockReturnValue({
      state: { reportId: "101", ruleId: "1.1" },
    });

    sessionStorage.setItem(
      "user",
      JSON.stringify({
        username: "AdminUser",
        email: "admin@example.com",
        companyId: 6,
      })
    );

    sessionStorage.setItem(
      "improvementActions",
      JSON.stringify({ "1.1": "Existing Improvement Action" })
    );

    // ✅ Mock fetch API
    jest.spyOn(global, "fetch").mockImplementation((url) => {
      const urlString = url.toString();
      if (urlString.includes("/api/improvement/point/6/1.1")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                id: 1,
                category: "Test Category",
                point: { pointNum: "1.1", title: "Test Evaluation" },
                actionDescription: "Mocked Improvement Action",
              },
            ]),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }
      return Promise.reject(new Error("Network request failed"));
    });
  });

  afterEach(() => {
    sessionStorage.clear();
    jest.restoreAllMocks();
  });

  test("renders user name and improvement actions", async () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(screen.getByText("AdminUser")).toBeInTheDocument();

    await waitFor(() =>
      expect(
        screen.getByText("Improvement Actions - Test Category")
      ).toBeInTheDocument()
    );

    expect(
      screen.getAllByText("Mocked Improvement Action")[0]
    ).toBeInTheDocument();
  });

  test("renders improvement actions as read-only", async () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(
        screen.getByText("Improvement Actions - Test Category")
      ).toBeInTheDocument();
    });

    expect(screen.getByText("1.1")).toBeInTheDocument();

    const textArea = screen.getByTestId("action-cell");
    expect(textArea).toHaveTextContent("Mocked Improvement Action");
  });

  test("displays an empty textarea when no improvement action exists", async () => {
    sessionStorage.clear();
    sessionStorage.setItem(
      "user",
      JSON.stringify({
        username: "AdminUser",
        email: "admin@example.com",
        companyId: 6, // ✅ Ensure valid companyId exists
      })
    );
    sessionStorage.setItem("improvementActions", JSON.stringify({}));

    // ✅ Ensure fetch returns an empty improvement actions array
    jest.spyOn(global, "fetch").mockImplementation((url) => {
      if (url.toString().includes("/api/improvement/point/6/1.1")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([]), // ✅ Return empty array
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }
      return Promise.reject(new Error("Network request failed"));
    });

    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(screen.getByText("No improvement actions found."));
  });

  test("navigates back when clicking the back button", async () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("logs out and navigates to login page", async () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(sessionStorage.getItem("user")).toBeNull();
    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
