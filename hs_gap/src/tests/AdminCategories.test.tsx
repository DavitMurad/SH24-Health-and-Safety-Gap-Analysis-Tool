import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import AdminCategories from "../AdminCategories";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
  useLocation: () => ({
    state: { companyId: 1, reportId: 2 },
  }),
  useParams: () => ({ companyName: "TestCompany" }),
}));

describe("AdminCategories", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem(
      "user",
      JSON.stringify({ id: 1, username: "Admin", comapnyId: 6 })
    );
    sessionStorage.setItem("token", "mockToken");

    global.fetch = jest.fn((input) => {
      const url = input.toString();

      // Mock categories endpoint
      if (url.includes("/api/categories")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                id: 1,
                categoryName: "H&S Policy",
                slug: "policy",
                questions: [
                  { id: 1, title: "Evaluation Point 1" },
                  { id: 2, title: "Evaluation Point 2" },
                ],
              },
              {
                id: 2,
                categoryName: "H&S Management",
                slug: "management",
                questions: [],
              },
            ]),
            { status: 200 }
          )
        );
      }

      // Mock scores submission
      if (url.includes("/submit")) {
        return Promise.resolve(new Response(null, { status: 200 }));
      }

      return Promise.reject(new Error(`Unmocked URL: ${url}`));
    });
  });

  test("renders category list and selects a category", async () => {
    render(
      <MemoryRouter>
        <AdminCategories />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument()
    );

    await waitFor(() =>
      expect(screen.getAllByText("H&S Policy")[0]).toBeInTheDocument()
    );

    fireEvent.click(screen.getByText("H&S Management"));

    await waitFor(() => {
      expect(
        screen.getAllByText(/Evaluation: H&S Management/i)[0]
      ).toBeInTheDocument();
    });
  });

  test("displays evaluation points", async () => {
    render(
      <MemoryRouter>
        <AdminCategories />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument()
    );

    await waitFor(() =>
      expect(screen.getByText("Evaluation Point 1")).toBeInTheDocument()
    );
    expect(screen.getByText("Evaluation Point 2")).toBeInTheDocument();
  });

  test("changes scores and submits them", async () => {
    render(
      <MemoryRouter>
        <AdminCategories />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.queryByText("Loading data...")).not.toBeInTheDocument()
    );

    const radioButtons = await screen.findAllByRole("radio");

    const goodRadio = radioButtons.find(
      (radio) => radio.getAttribute("value") === "good"
    );

    fireEvent.click(goodRadio!);

    expect(goodRadio).toBeChecked();

    fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/submit"),
        expect.objectContaining({ method: "POST" })
      );
    });
  });
});
