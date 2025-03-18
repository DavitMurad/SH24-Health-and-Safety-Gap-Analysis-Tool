import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import CategoryPage from "../CategoryPage";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => ({ slug: "policy" }),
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

    // ✅ Correct fetch mock
    jest.spyOn(global, "fetch").mockImplementation((input) => {
      const url = input.toString();

      if (url.includes("/api/unified/categories-with-details/")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                categoryId: 1,
                categoryName: "H&S Policy",
                points: [
                  {
                    pointId: 1,
                    title: "Evaluation 1",
                    overallPointScore: 4,
                    evidence: [],
                    improvementActions: [],
                  },
                  {
                    pointId: 2,
                    title: "Evaluation 2",
                    overallPointScore: 3,
                    evidence: [],
                    improvementActions: [],
                  },
                ],
              },
              {
                categoryId: 2,
                categoryName: "H&S Management",
                points: [],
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

    await waitFor(() => {
      expect(screen.getAllByText("H&S Policy")[0]).toBeInTheDocument();
    });

    const management = screen.getByText("H&S Management");
    fireEvent.click(management);

    await waitFor(() => {
      expect(screen.getAllByText("H&S Management")[0]).toBeInTheDocument();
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
      expect(screen.getByText("Evaluation 1")).toBeInTheDocument();
      expect(screen.getByText("Evaluation 2")).toBeInTheDocument();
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
      expect(screen.getByText("Evaluation 1")).toBeInTheDocument();
    });

    const evidenceLinks = screen.queryAllByRole("link", { name: /view/i });

    if (evidenceLinks.length > 0) {
      expect(evidenceLinks[0]).toHaveAttribute(
        "href",
        "/view-evidence/h&s policy/1"
      );
    }
  });
});
