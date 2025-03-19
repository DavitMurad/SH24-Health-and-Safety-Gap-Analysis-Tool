import React from "react";
import { Link } from "react-router-dom";
import "../css/AdminCategories.css";
import { Category, Point, User } from "../AdminCategories";

interface EvaluationTableProps {
  currentCategory: string;
  evaluationPoints: Point[];
  adminScores: { [pointId: number]: string };
  onScoreChange: (pointId: number, rating: string) => void;
  onSubmit: () => void;
  user: User | null;
  category: Category | null;
  ratingTotals: { [key: string]: number };
  overallTotal: number;
  companyId: number;
  reportId: number; // Add this line
}

const EvaluationTable: React.FC<EvaluationTableProps> = ({
  currentCategory,
  evaluationPoints,
  adminScores,
  onScoreChange,
  onSubmit,
  user,
  category,
  ratingTotals,
  overallTotal,
  companyId,
  reportId,
}) => {
  // Rating labels based on scoring system
  const ratingLabels: { [key: string]: string } = {
    exceptional: "Exceptional Compliance (Score 5)",
    good: "Good Compliance (Score 4)",
    basic: "Basic Compliance (Score 3)",
    "needs-improvement": "Needs Improvement (Score 2)",
    unsatisfactory: "Unsatisfactory (Score 1)",
  };

  // Calculate max possible score (5 points per question)
  const maxPossibleScore = evaluationPoints.length * 5;

  // Calculate percentage score if we have evaluation points
  const percentageScore =
    evaluationPoints.length > 0
      ? Math.round((overallTotal / maxPossibleScore) * 100)
      : 0;

  console.log("🔍 EvaluationTable Debug - Company ID:", companyId);
  console.log("🔍 EvaluationTable Debug - Category ID:", category?.id);
  console.log(
    "🔍 EvaluationTable Debug - Point ID:",
    evaluationPoints.map((p) => p.id)
  );

  return (
    <div className="admin-categories-right">
      <h2 className="category-right-header">Evaluation: {currentCategory}</h2>

      {/* Table Header */}
      <div className="rating-header">
        <span className="rating-label">Evaluation Point</span>
        {Object.entries(ratingLabels).map(([rating, label]) => (
          <span className="rating-label" key={rating}>
            {label}
          </span>
        ))}
        <span className="rating-label">Evidence By</span>
        <span className="rating-label">Improvement Action</span>
      </div>

      {/* Evaluation Rows */}
      {evaluationPoints.map((point) => (
        <div className="rating-row" key={point.id}>
          <div className="rating-description">{point.title}</div>

          {/* Radio buttons for grading */}
          {Object.keys(ratingLabels).map((rating) => (
            <div key={rating} className={`rating-cell ${rating}`}>
              <label>
                <input
                  type="radio"
                  name={`rating-${currentCategory}-${point.id}`}
                  value={rating}
                  checked={adminScores[Number(point.id)] === rating}
                  onChange={() => {
                    console.log(
                      `Updating score for ${point.title} to ${rating}`
                    );
                    onScoreChange(point.id, rating);
                  }}
                />
              </label>
            </div>
          ))}

          {/* Submit Evidence Link */}
          <div className="rating-cell evidence">
            <Link
              to="/submitEvidence"
              state={{
                companyId: companyId || 0,
                categoryId: category?.id || 0,
                pointId: point.id,
                categoryName: category?.categoryName || "Unknown",
                reportId: reportId || 0, // Replace report with reportId
                pointTitle: point.title, // ✅ Pass the evaluation point title
              }}
              className="evidence-link"
            >
              Submit Evidence
            </Link>
          </div>

          {/* Improvement Action Link */}
          <div className="rating-cell summary">
            <Link
              to="/ImprovementDetailPage"
              state={{
                ruleId: point.id,
                categoryId: category?.id || 0,
                companyId: companyId || 0,
                categoryName: currentCategory,
                reportId: reportId || 0, // Add the reportId
              }}
              className="summary-link"
            >
              Write a Summary
            </Link>
          </div>
        </div>
      ))}

      {/* Summary Row */}
      <div className="rating-row summary-row">
        <div className="rating-description">Summary</div>
        {Object.keys(ratingLabels).map((rating) => (
          <div key={rating} className={`rating-cell ${rating}`}>
            {ratingTotals[rating] || 0}
          </div>
        ))}
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
      </div>

      {/* Total Score Row */}
      <div className="rating-row total-score-row">
        <div className="rating-description">
          Total Score: {overallTotal} / {maxPossibleScore} ({percentageScore}%)
        </div>
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
        <div className="rating-cell"></div>
      </div>

      {/* Submit Button */}
      <div className="submit-container">
        <button className="submit-btn" onClick={onSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
};

export default EvaluationTable;
