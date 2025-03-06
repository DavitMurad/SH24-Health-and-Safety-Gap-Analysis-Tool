import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  MemoryRouter,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";
import "@testing-library/jest-dom";
import ImprovementDetailPage from "../ImprovementDetailPage";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
  useLocation: jest.fn(),
  useParams: jest.fn(),
}));

describe("ImprovementDetailPage Component", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useParams as jest.Mock).mockReturnValue({ categoryName: "Test Category" });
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
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    expect(screen.getByText("AdminUser")).toBeInTheDocument();

    await waitFor(() =>
      expect(screen.getByText("Improvement Actions")).toBeInTheDocument()
    );

    expect(screen.getByText("Existing Improvement Action")).toBeInTheDocument();
  });

  test("allows editing improvement action", async () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    const textArea = await screen.findByRole("textbox");
    fireEvent.change(textArea, { target: { value: "Updated Action" } });

    expect(textArea).toHaveValue("Updated Action");
  });

  test("saves improvement action and navigates back", async () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    const textArea = await screen.findByRole("textbox");
    fireEvent.change(textArea, {
      target: { value: "Updated Improvement Action" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Save/i }));

    const savedActions = JSON.parse(
      sessionStorage.getItem("improvementActions") || "{}"
    );
    expect(savedActions["1.1"]).toBe("Updated Improvement Action");

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("navigates back when clicking back button", () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("logs out and navigates to login page", () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(sessionStorage.getItem("user")).toBeNull();

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
