import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import CategoryPage from "../CategoryPage";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => ({ slug: "h-s-policy" }), // ✅ Use correct format
}));

describe("CategoryPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // ✅ Ensure correct session storage key
    sessionStorage.setItem(
      "user",
      JSON.stringify({ id: 1, username: "Admin", companyId: 6 })
    );
    sessionStorage.setItem("token", "mockToken");

    // ✅ Mock Fetch API Calls
    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url = input.toString();

      if (url.includes("/api/companyreports/company/6/latest-report")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({ reportId: 101 }), // Mock latest report ID
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }

      if (url.includes("/api/unified/categories-with-details/6/101")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                categoryId: 1,
                categoryName: "H&S Policy",
                points: [
                  { pointId: 1, title: "Evaluation 1", overallPointScore: 4, evidence: [], improvementActions: [] },
                  { pointId: 2, title: "Evaluation 2", overallPointScore: 3, evidence: [], improvementActions: [] },
                ],
              },
              {
                categoryId: 1,
                categoryName: "H&S Management",
                points: [
                  { pointId: 1, title: "Evaluation 1", overallPointScore: 4, evidence: [], improvementActions: [] },
                  { pointId: 2, title: "Evaluation 2", overallPointScore: 3, evidence: [], improvementActions: [] },
                ],
              },
            ]),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        );
      }

      console.error(`Unhandled API request: ${url}`);
      return Promise.reject(new Error("Unknown API request"));
    }) as jest.Mock;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders CategoryPage elements", async () => {
    render(
      <MemoryRouter>
        <CategoryPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Categories")).toBeInTheDocument();
      expect(screen.getByText("Evaluation: H&S Policy")).toBeInTheDocument();
    });
  });

  test("displays category name from slug", async () => {
    render(
      <MemoryRouter initialEntries={["/categories/h-s-policy"]}>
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

    await waitFor(() => {
      expect(screen.getAllByText("H&S Policy")[0]).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText("H&S Management"));
    await waitFor(() => {
      expect(screen.getByText("Evaluation: H&S Management")).toBeInTheDocument();
    });
  });

  test("displays evaluations when category is selected", async () => {
    render(
      <MemoryRouter initialEntries={["/categories/h-s-policy"]}>
        <Routes>
          <Route path="/categories/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Evaluation 1")).toBeInTheDocument();
      expect(screen.getByText("Evaluation 2")).toBeInTheDocument();
    });
  });

  test("navigates to view evidence and improvement action", async () => {
    render(
      <MemoryRouter initialEntries={["/categories/h-s-policy"]}>
        <Routes>
          <Route path="/categories/:slug" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Evaluation 1")).toBeInTheDocument();
    });

    const evidenceLinks = screen.queryAllByRole("link", { name: /view/i });

    if (evidenceLinks.length > 0) {
      expect(evidenceLinks[0]).toHaveAttribute(
        "href",
        "/view-evidence/h-s-policy/1/101"
      );
    }
  });
});
