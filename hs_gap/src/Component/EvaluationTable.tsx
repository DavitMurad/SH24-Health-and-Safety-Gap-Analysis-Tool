// EvaluationTable.tsx
import React from "react";
//import { EvaluationPoint } from "../data/evaluationData";
import "../css/AdminCategories.css";
import { Link } from "react-router-dom";

import type { Category } from "../AdminCategories";

import type { Point } from "../AdminCategories";

interface CategoryListProps {
  categories: Category[];
  currentCategory: Category;
  onSelectCategory: (category: Category) => void;
}

interface EvaluationTableProps {
  currentCategory: Category;
  evaluationPoints: Point[];
  ratingSelections: { [rowId: number]: string };
  onRatingChange: (rowId: number, rating: string) => void;
  ratingTotals: { [key: string]: number };
  overallTotal: number;
}

const EvaluationTable: React.FC<EvaluationTableProps> = ({
  currentCategory,
  evaluationPoints,
  ratingSelections,
  onRatingChange,
  ratingTotals,
  overallTotal,
}) => {
  return (
    <div className="admin-categories-right">
      <h2 className="category-right-header">Evaluation: {currentCategory.categoryName}</h2>
      {/* Table header */}
      <div className="rating-header">
        <span className="rating-label">Evaluation Point</span>
        <span className="rating-label">Exceptional Compliance (Score 5)</span>
        <span className="rating-label">Good Compliance (Score 4)</span>
        <span className="rating-label">Basic Compliance (Score 3)</span>
        <span className="rating-label">Needs Improvement (Score 2)</span>
        <span className="rating-label">Unsatisfactory (Score 1)</span>
        <span className="rating-label">Evidence By</span>
        <span className="rating-label">Improvement Action</span>
      </div>

      {/* Evaluation rows */}
      {evaluationPoints.map((row) => (
        <div className="rating-row" key={row.id}>
          <div className="rating-description">{row.title}</div>

          <div className="rating-cell exceptional">
            <label>
              <input
                type="radio"
                name={`rating-${currentCategory}-${row.id}`}
                value="exceptional"
                checked={ratingSelections[row.id] === "exceptional"}
                onChange={() => onRatingChange(row.id, "exceptional")}
              />
            </label>
          </div>

          <div className="rating-cell good">
            <label>
              <input
                type="radio"
                name={`rating-${currentCategory}-${row.id}`}
                value="good"
                checked={ratingSelections[row.id] === "good"}
                onChange={() => onRatingChange(row.id, "good")}
              />
            </label>
          </div>

          <div className="rating-cell basic">
            <label>
              <input
                type="radio"
                name={`rating-${currentCategory}-${row.id}`}
                value="basic"
                checked={ratingSelections[row.id] === "basic"}
                onChange={() => onRatingChange(row.id, "basic")}
              />
            </label>
          </div>

          <div className="rating-cell needs-improvement">
            <label>
              <input
                type="radio"
                name={`rating-${currentCategory}-${row.id}`}
                value="needs-improvement"
                checked={ratingSelections[row.id] === "needs-improvement"}
                onChange={() => onRatingChange(row.id, "needs-improvement")}
              />
            </label>
          </div>

          <div className="rating-cell unsatisfactory">
            <label>
              <input
                type="radio"
                name={`rating-${currentCategory}-${row.id}`}
                value="unsatisfactory"
                checked={ratingSelections[row.id] === "unsatisfactory"}
                onChange={() => onRatingChange(row.id, "unsatisfactory")}
              />
            </label>
          </div>

          {/* Update: Use Link to navigate to /submitEvidence with state */}
          <div className="rating-cell evidence">
            <Link
              to="/submitEvidence"
              state={{
                categoryName: currentCategory,
                evaluationPointIndex: row.id,
              }}
              className="evidence-link"
            >
              Submit Evidence
            </Link>
          </div>

          <div className="rating-cell summary">
            <Link
              to="/ImprovementDetailPage"
              state={{ ruleId: row.id }}
              className="summary-link"
            >
              Write a Summary
            </Link>
          </div>
        </div>
      ))}

      {/* Scores summary */}
      <div className="rating-row summary-row">
        <div className="rating-description">H&amp;S/Evaluation Scores</div>
        <div className="rating-cell exceptional">
          {ratingTotals.exceptional || 0}
        </div>
        <div className="rating-cell good">{ratingTotals.good || 0}</div>
        <div className="rating-cell basic">{ratingTotals.basic || 0}</div>
        <div className="rating-cell needs-improvement">
          {ratingTotals["needs-improvement"] || 0}
        </div>
        <div className="rating-cell unsatisfactory">
          {ratingTotals.unsatisfactory || 0}
        </div>
        <div className="rating-cell evidence"></div>
        <div className="rating-cell summary"></div>
      </div>

      <div className="rating-row total-score-row">
        <div className="rating-description">Total Score</div>
        <div
          className="total-score"
          style={{
            gridColumn: "2 / span 5",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {overallTotal}
        </div>
        <div className="rating-cell evidence"></div>
        <div className="rating-cell summary"></div>
      </div>

      <div className="submit-container">
        <button className="submit-btn">Submit</button>
      </div>
    </div>
  );
};

export default EvaluationTable;
