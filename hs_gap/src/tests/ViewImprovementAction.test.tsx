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

describe("ViewImprovementAction Component", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useParams as jest.Mock).mockReturnValue({
      categoryName: "Test Category",
      id: "1.1",
    });
    (useLocation as jest.Mock).mockReturnValue({
      state: { ruleId: "1.1" },
    });

    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "AdminUser", email: "admin@example.com" })
    );

    sessionStorage.setItem(
      "improvementActions",
      JSON.stringify({ "1.1": "Existing Improvement Action" })
    );
  });

  test("renders user name and improvement actions", async () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    expect(screen.getByText("AdminUser")).toBeInTheDocument();

    await waitFor(() =>
      expect(screen.getByText("Improvement Actions")).toBeInTheDocument()
    );

    expect(screen.getByText("Existing Improvement Action")).toBeInTheDocument();
  });

  test("renders improvement actions as read-only", async () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("H&S Policy")).toBeInTheDocument();
    });

    expect(screen.getByText("1.1")).toBeInTheDocument();

    const textArea = await screen.findByRole("textbox");
    expect(textArea).toHaveValue("Existing Improvement Action");
    expect(textArea).toHaveAttribute("readonly");
  });

  test("displays an empty textarea when no improvement action exists", async () => {
    sessionStorage.setItem("improvementActions", JSON.stringify({}));

    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    const textArea = await screen.findByRole("textbox");
    expect(textArea).toHaveValue("");
    expect(textArea).toHaveAttribute("readonly"); //
  });

  test("navigates back when clicking the back button", () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("logs out and navigates to login page", () => {
    render(
      <MemoryRouter>
        <ViewImprovementAction />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(sessionStorage.getItem("user")).toBeNull();
    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
