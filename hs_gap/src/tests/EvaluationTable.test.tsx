import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import EvaluationTable from "../Component/EvaluationTable";

const mockOnRatingChange = jest.fn();
const mockSubmitChanges = jest.fn();

const mockUser = { id: 1, username: "TestUser", email: "test@example.com" };
const mockCategory = {
  id: 1,
  categoryName: "H&S Policy",
  slug: "h&s-policy",
  questions: [],
};

const mockEvaluationPoints = [
  { id: "1.1", title: "Evaluation 1" },
  { id: "1.2", title: "Evaluation 2" },
];

const mockRatings = {
  1.1: "good",
  1.2: "basic",
};

const mockRatingTotals = {
  exceptional: 1,
  good: 2,
  basic: 3,
  "needs-improvement": 1,
  unsatisfactory: 0,
};

const mockOverallTotal = 10;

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
          ratingSelections={mockRatings}
          onRatingChange={mockOnRatingChange}
          ratingTotals={mockRatingTotals}
          overallTotal={mockOverallTotal}
          submitChanges={mockSubmitChanges}
          user={mockUser}
          category={mockCategory}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Evaluation: H&S Policy")).toBeInTheDocument();
    expect(screen.getByText("Evaluation 1")).toBeInTheDocument();
    expect(screen.getByText("Evaluation 2")).toBeInTheDocument();
  });

  test("allows selecting a rating and calls onRatingChange", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          ratingSelections={mockRatings}
          onRatingChange={mockOnRatingChange}
          ratingTotals={mockRatingTotals}
          overallTotal={mockOverallTotal}
          submitChanges={mockSubmitChanges}
          user={mockUser}
          category={mockCategory}
        />
      </MemoryRouter>
    );

    const exceptionalRadio = screen.getAllByRole("radio")[0];

    fireEvent.click(exceptionalRadio);

    expect(mockOnRatingChange).toHaveBeenCalled();
  });

  test("renders total scores correctly", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          ratingSelections={mockRatings}
          onRatingChange={mockOnRatingChange}
          ratingTotals={mockRatingTotals}
          overallTotal={mockOverallTotal}
          submitChanges={mockSubmitChanges}
          user={mockUser}
          category={mockCategory}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Total Score")).toBeInTheDocument();
    expect(screen.getByText(mockOverallTotal.toString())).toBeInTheDocument();
  });

  test("navigates correctly when clicking 'Submit Evidence'", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          ratingSelections={mockRatings}
          onRatingChange={mockOnRatingChange}
          ratingTotals={mockRatingTotals}
          overallTotal={mockOverallTotal}
          submitChanges={mockSubmitChanges}
          user={mockUser}
          category={mockCategory}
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
          ratingSelections={mockRatings}
          onRatingChange={mockOnRatingChange}
          ratingTotals={mockRatingTotals}
          overallTotal={mockOverallTotal}
          submitChanges={mockSubmitChanges}
          user={mockUser}
          category={mockCategory}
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

  test("triggers submitChanges when clicking the submit button", () => {
    render(
      <MemoryRouter>
        <EvaluationTable
          currentCategory="H&S Policy"
          evaluationPoints={mockEvaluationPoints}
          ratingSelections={mockRatings}
          onRatingChange={mockOnRatingChange}
          ratingTotals={mockRatingTotals}
          overallTotal={mockOverallTotal}
          submitChanges={mockSubmitChanges}
          user={mockUser}
          category={mockCategory}
        />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: "Submit" });
    fireEvent.click(submitButton);

    expect(mockSubmitChanges).toHaveBeenCalled();
  });
});
