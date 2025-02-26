import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route, useParams } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import CategoryImprovementDetail from "../CategoryImprovementDetail";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: jest.fn(),
}));

describe("CategoryImprovementDetail Component", () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.restoreAllMocks();
  });

  test("redirects to login if no user session exists", async () => {
    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    render(
      <MemoryRouter>
        <CategoryImprovementDetail />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });

  test("displays the correct username from session storage", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    render(
      <MemoryRouter>
        <CategoryImprovementDetail />
      </MemoryRouter>
    );

    expect(await screen.findByText("JohnDoe")).toBeInTheDocument();
  });

  test("renders improvement actions for the category correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    render(
      <MemoryRouter>
        <CategoryImprovementDetail />
      </MemoryRouter>
    );

    expect(
      screen.getByText("Improvement Actions for H&S Policy")
    ).toBeInTheDocument();
    expect(screen.getByText("1.1")).toBeInTheDocument();
    expect(
      screen.getByText("Implement an annual review process for H&S policies.")
    ).toBeInTheDocument();
  });

  test("shows 'No improvement actions found' if category has no improvements", async () => {
    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Meetings" });

    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter>
        <CategoryImprovementDetail />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/No improvement actions found/i)
    ).toBeInTheDocument();
  });

  test("handles logout and redirects to login", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    render(
      <MemoryRouter>
        <CategoryImprovementDetail />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("Logout"));

    expect(mockNavigate).toHaveBeenCalledWith("/login");
    expect(sessionStorage.getItem("user")).toBeNull();
  });

  test("back button navigates to ClientSummaryPage", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    render(
      <MemoryRouter>
        <CategoryImprovementDetail />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("Back"));

    expect(mockNavigate).toHaveBeenCalledWith("/ClientSummaryPage");
  });
});
