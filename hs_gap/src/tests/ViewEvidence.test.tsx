import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import ViewEvidence from "../ViewEvidence";
import userEvent from "@testing-library/user-event";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("ViewEvidence", () => {
  const mockNavigate = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
    (require("react-router-dom").useNavigate as jest.Mock).mockReturnValue(
      mockNavigate
    );
  });

  test("renders category name and evaluation point correctly", () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/Health%20&%20Safety/1.1"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/View Evidence - Health & Safety/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/\(Evaluation Point 1.1\)/i)).toBeInTheDocument();
  });

  test("displays text evidence", () => {
    render(
      <MemoryRouter initialEntries={["/view-evidence/CategoryName/2.1"]}>
        <Routes>
          <Route
            path="/view-evidence/:categoryName/:evaluationPointId"
            element={<ViewEvidence />}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Sample text evidence for evaluation point...")
    ).toBeInTheDocument();
  });

  test("renders and opens file when clicking the 'Download' button", async () => {
    render(
      <MemoryRouter>
        <ViewEvidence />
      </MemoryRouter>
    );

    expect(screen.getByText("Document1.pdf")).toBeInTheDocument();
    expect(screen.getByText("Image2.jpg")).toBeInTheDocument();

    const mockWindowOpen = jest
      .spyOn(window, "open")
      .mockImplementation(() => null);

    const downloadButtons = screen.getAllByRole("button", {
      name: /Download/i,
    });
    expect(downloadButtons.length).toBeGreaterThan(0);
    fireEvent.click(downloadButtons[0]);

    expect(mockWindowOpen).toHaveBeenCalledTimes(1);
    expect(mockWindowOpen).toHaveBeenCalledWith(
      "/path/to/document1.pdf",
      "_blank"
    );

    mockWindowOpen.mockRestore();
  });

  test("clicking back button navigates to previous page", () => {
    render(
      <MemoryRouter>
        <ViewEvidence />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});
