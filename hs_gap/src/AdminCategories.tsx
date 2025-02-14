// AdminCategories.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { FaUserCircle } from "react-icons/fa";
import "./css/AdminCategories.css";

import CategoryList from "./Component/CategoryList";
import EvaluationTable from "./Component/EvaluationTable";
import { categories, evaluations } from "./data/evaluationData";

interface User {
  username: string;
  email: string;
}

const ratingValues: { [key: string]: number } = {
  exceptional: 5,
  good: 4,
  basic: 3,
  "needs-improvement": 2,
  unsatisfactory: 1,
};

const AdminCategories: React.FC = () => {
  // User authentication state
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Current category state
  const [currentCategory, setCurrentCategory] = useState<string>("H&S Policy");

  // Rating selections state (per category: rowId -> rating string)
  const [ratingSelections, setRatingSelections] = useState<{
    [category: string]: { [rowId: string]: string };
  }>({});

  // Handle rating change for the current category
  const handleRatingChange = (rowId: string, rating: string) => {
    setRatingSelections((prev) => {
      const categoryRatings = prev[currentCategory] || {};
      return {
        ...prev,
        [currentCategory]: { ...categoryRatings, [rowId]: rating },
      };
    });
  };

  // Get the current category's evaluation points and ratings
  const evaluationPoints = evaluations[currentCategory];
  const currentRatings = ratingSelections[currentCategory] || {};

  // Compute totals per rating type for the current category
  const ratingTotals: { [key: string]: number } = {
    exceptional: 0,
    good: 0,
    basic: 0,
    "needs-improvement": 0,
    unsatisfactory: 0,
  };

  Object.values(currentRatings).forEach((rating) => {
    ratingTotals[rating] += ratingValues[rating];
  });

  const overallTotal = Object.values(currentRatings).reduce(
    (sum, rating) => sum + ratingValues[rating],
    0
  );

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown dropdown-auto-left">
          <button className="dropdown-btn">
            <FaUserCircle size={20} className="user-icon-margin" />
            {user?.username || "Admin"}
          </button>
          <div className="dropdown-content">
            <Link className="dropdown-item" to="/OverallHomepage">
              Home Page
            </Link>
            <Link className="dropdown-item" to="/DashboardPage">
              Dashboard
            </Link>
            <button className="dropdown-item" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="admin-categories-container">
        <CategoryList
          categories={categories}
          currentCategory={currentCategory}
          onSelectCategory={setCurrentCategory}
        />
        <EvaluationTable
          currentCategory={currentCategory}
          evaluationPoints={evaluationPoints}
          ratingSelections={currentRatings}
          //onRatingChange={handleRatingChange}
          ratingTotals={ratingTotals}
          overallTotal={overallTotal}
        />
      </div>
    </>
  );
};

export default AdminCategories;

