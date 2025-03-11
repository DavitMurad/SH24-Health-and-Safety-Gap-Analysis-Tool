import React from "react";
import {
  render,
  screen,
  waitFor,
  fireEvent,
  within,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import CategoryPage from "../CategoryPage";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => ({ slug: "policy" }), // Simulating category slug
}));

describe("CategoryPage", () => {
  let mockCategories;
  let mockEvaluations;

  beforeAll(() => {
    // Define mock data before mocking the module
    mockCategories = ["H&S Policy", "H&S Management", "H&S Meetings"];

    mockEvaluations = {
      "H&S Policy": [
        { id: "1.1", title: "Evaluation 1" },
        { id: "1.2", title: "Evaluation 2" },
      ],
    };

    // Mock the module AFTER defining data
    jest.doMock("../data/evaluationData", () => ({
      categories: mockCategories,
      evaluations: mockEvaluations,
    }));
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders CategoryPage elements", async () => {
    render(
      <MemoryRouter>
        <CategoryPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Categories")).toBeInTheDocument();
    expect(screen.getByText("Evaluation: H&S Policy")).toBeInTheDocument();
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });

  test("displays category name from slug", async () => {
    render(
      <MemoryRouter initialEntries={["/categories/policy"]}>
        <Routes>
          <Route path="/categories/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText("H&S Policy")[0]).toBeInTheDocument();
    });
  });

  test("navigates when clicking a category", async () => {
    render(
      <MemoryRouter>
        <CategoryPage />
      </MemoryRouter>
    );

    const policy = screen.getAllByText("H&S Policy")[1];
    fireEvent.click(policy);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/categories/policy");
    });

    const management = screen.getByText("H&S Management");
    fireEvent.click(management);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/categories/management");
    });
  });

  test("displays evaluations when category is selected", async () => {
    render(
      <MemoryRouter initialEntries={["/categories/policy"]}>
        <Routes>
          <Route path="/categories/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      const evaluations = screen.getAllByText((content) =>
        content.includes("Evaluation")
      );
      expect(evaluations.length).toBeGreaterThan(0);
    });
  });

  test("navigates to view evidence and improvement action", async () => {
    render(
      <MemoryRouter initialEntries={["/categories/policy"]}>
        <Routes>
          <Route path="/categories/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText(/Evaluation/i).length).toBeGreaterThan(0);
    });

    const evidenceLinks = screen.getAllByRole("link", { name: /view/i });
    const firstEvidenceLink = evidenceLinks[0];

    // Verify the href is correctly encoded
    expect(firstEvidenceLink).toHaveAttribute(
      "href",
      "/view-evidence/h&s policy/1.1"
    );
  });
});
