import React from "react";
import { render, screen } from "@testing-library/react";
import {
  MemoryRouter,
  Routes,
  Route,
  useParams,
  useLocation,
} from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import CategoryImprovementDetail from "../CategoryImprovementDetail";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: jest.fn(),
  useLocation: jest.fn(),
}));

describe("CategoryImprovementDetail", () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.restoreAllMocks();
  });

  test("renders improvement actions for the category correctly", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    (useLocation as jest.Mock).mockReturnValue({
      state: {
        improvementActions: [
          {
            pointId: "1.1",
            pointTitle: "H&S Policy Review",
            description: "Implement an annual review process for H&S policies.",
          },
        ],
      },
    });

    render(
      <MemoryRouter initialEntries={["/category/H&S%20Policy"]}>
        <Routes>
          <Route
            path="/category/:categoryName"
            element={<CategoryImprovementDetail />}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Improvement Actions for H&S Policy")
    ).toBeInTheDocument();
    expect(screen.getByText("1.1")).toBeInTheDocument();
    expect(screen.getByText("H&S Policy Review")).toBeInTheDocument();
    expect(
      screen.getByText("Implement an annual review process for H&S policies.")
    ).toBeInTheDocument();
  });

  test("shows 'No improvement actions found' if category has no improvements", async () => {
    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Meetings" });

    (useLocation as jest.Mock).mockReturnValue({ state: undefined }); // ✅ Ensure state is undefined

    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    render(
      <MemoryRouter initialEntries={["/category/H&S%20Meetings"]}>
        <Routes>
          <Route
            path="/category/:categoryName"
            element={<CategoryImprovementDetail />}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/No improvement actions found/i)
    ).toBeInTheDocument();
  });

  test("back button navigates to ClientSummaryPage", async () => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({ username: "JohnDoe", role: "CLIENT" })
    );

    (useParams as jest.Mock).mockReturnValue({ categoryName: "H&S Policy" });

    (useLocation as jest.Mock).mockReturnValue({ state: {} });

    render(
      <MemoryRouter initialEntries={["/category/H&S%20Policy"]}>
        <Routes>
          <Route
            path="/category/:categoryName"
            element={<CategoryImprovementDetail />}
          />
        </Routes>
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText("Back"));

    expect(mockNavigate).toHaveBeenCalledWith("/ClientSummaryPage");
  });
});
