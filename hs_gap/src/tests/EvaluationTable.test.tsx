import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import EvaluationTable from "../Component/EvaluationTable";
import { Point } from "../AdminCategories";

const mockOnScoreChange = jest.fn();
const mockOnSubmit = jest.fn();

const mockUser = { id: 1, username: "TestUser", email: "test@example.com" };
const mockCategory = {
  id: 1,
  categoryName: "H&S Policy",
  slug: "h&s-policy",
  questions: [],
};

const mockEvaluationPoints: Point[] = [
  { id: 1.1, title: "Evaluation 1" },
  { id: 1.2, title: "Evaluation 2" },
];

const mockAdminScores = {
  "1.1": "good",
  "1.2": "basic",
};

describe("EvaluationTable Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders EvaluationTable with evaluation points", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          adminScores={mockAdminScores}
          onScoreChange={mockOnScoreChange}
          onSubmit={mockOnSubmit}
          user={mockUser}
          category={mockCategory}
          ratingTotals={{}}
          overallTotal={0}
          companyId={0}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Evaluation: H&S Policy")).toBeInTheDocument();
    expect(screen.getByText("Evaluation 1")).toBeInTheDocument();
    expect(screen.getByText("Evaluation 2")).toBeInTheDocument();
  });

  test("allows selecting a rating and calls onScoreChange", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          adminScores={mockAdminScores}
          onScoreChange={mockOnScoreChange}
          onSubmit={mockOnSubmit}
          user={mockUser}
          category={mockCategory}
          ratingTotals={{}}
          overallTotal={0}
          companyId={0}
        />
      </MemoryRouter>
    );

    // Select a radio button for "Evaluation 1" changing its rating
    const radioButtons = screen.getAllByRole("radio");
    fireEvent.click(radioButtons[0]); // Select first radio button

    expect(mockOnScoreChange).toHaveBeenCalled();
  });

  test("navigates correctly when clicking 'Submit Evidence'", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          adminScores={mockAdminScores}
          onScoreChange={mockOnScoreChange}
          onSubmit={mockOnSubmit}
          user={mockUser}
          category={mockCategory}
          ratingTotals={{}}
          overallTotal={0}
          companyId={0}
        />
      </MemoryRouter>
    );

    const submitEvidenceLinks = screen.getAllByRole("link", {
      name: "Submit Evidence",
    });

    expect(submitEvidenceLinks.length).toBeGreaterThan(0);
    expect(submitEvidenceLinks[0]).toHaveAttribute("href", "/submitEvidence");
  });

  test("navigates correctly when clicking 'Write a Summary'", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          adminScores={mockAdminScores}
          onScoreChange={mockOnScoreChange}
          onSubmit={mockOnSubmit}
          user={mockUser}
          category={mockCategory}
          ratingTotals={{}}
          overallTotal={0}
          companyId={0}
        />
      </MemoryRouter>
    );

    const writeSummaryLinks = screen.getAllByRole("link", {
      name: "Write a Summary",
    });

    expect(writeSummaryLinks.length).toBeGreaterThan(0);
    expect(writeSummaryLinks[0]).toHaveAttribute(
      "href",
      "/ImprovementDetailPage"
    );
  });

  test("triggers onSubmit when clicking the submit button", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          adminScores={mockAdminScores}
          onScoreChange={mockOnScoreChange}
          onSubmit={mockOnSubmit}
          user={mockUser}
          category={mockCategory}
          ratingTotals={{}}
          overallTotal={0}
          companyId={0}
        />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: "Submit" });
    fireEvent.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalled();
  });
});
