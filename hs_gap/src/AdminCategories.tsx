import React, { useEffect, useState } from "react";
import { useNavigate, Link, useLocation, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
// import { FaUserCircle } from "react-icons/fa";
import "./css/AdminCategories.css";
import "./css/Dropdown.css"; // Import shared dropdown styles
import CategoryList from "./Component/CategoryList";
import EvaluationTable from "./Component/EvaluationTable";
import LoadingAnimation from "./Component/Loader"; // Import the new component
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';

interface Company {
  name: string;
  slug: string;
  id: number;
}

interface Report {
  title: string;
  id: number;
}

export interface Category {
  id: number;
  categoryName: string;
  slug: string;
  questions: Point[];
}

export interface User {
  username: string;
  email: string;
  id: number;
}

export interface Point {
  title: string;
  id: number;
}

const ratingValues: { [key: string]: number } = {
  exceptional: 5,
  good: 4,
  basic: 3,
  "needs-improvement": 2,
  unsatisfactory: 1,
};

const flippedRatingValues: { [key: number]: string } = {
  5: "exceptional",
  4: "good",
  3: "basic",
  2: "needs-improvement",
  1: "unsatisfactory",
};

const AdminCategories: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const [company, setCompany] = useState<Company | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [adminScores, setAdminScores] = useState<{ [pointId: number]: string }>(
    {}
  );
  const [showSuccessPopup, setShowSuccessPopup] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const location = useLocation();
  const { companyId, reportId } = location.state || {};
  const { companyName } = useParams();
  const decodedCompanyName = decodeURIComponent(companyName || "");
  const evaluationPoints = category?.questions || [];

  // Fetch user data
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  // Fetch all categories and set default category
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    setIsLoading(true);
    fetch(buildApiUrl(API_ENDPOINTS.CATEGORIES), {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
        setCategory(data.length > 0 ? data[0] : null); // Set first category by default
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
        setIsLoading(false);
      });
  }, []);

  // Fetch scores for selected category
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token || !category?.id || !user?.id) return;

    setIsLoading(true);
    const url = `${API_BASE_URL}/api/point/${user.id}/${companyId}/${reportId}/${category.id}/scores`;

    console.log("🔹 Fetching scores from:", url);

    fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`❌ Error fetching scores: ${response.status}`);
        }
        return response.json();
      })
      .then((fetchedScores: Record<number, number>) => {
        console.log("✅ Raw Scores from Backend:", fetchedScores);

        // Create a mapping from **actual UI Point IDs** to their scores
        const mappedScores: { [key: number]: string } = {};

        if (category?.questions) {
          category.questions.forEach((point) => {
            const score = fetchedScores[point.id]; // ✅ Use correct ID from UI
            if (score !== undefined) {
              mappedScores[point.id] =
                flippedRatingValues[score] || "unsatisfactory";
            } else {
              console.warn(
                `⚠️ No score found for point ID ${point.id} → Assigning default.`
              );
              mappedScores[point.id] = ""; // Default to empty selection if no prior score
            }
          });
        }

        console.log("✅ Mapped Scores for UI:", mappedScores);
        setAdminScores(mappedScores);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("❌ Error fetching scores:", error.message);
        setAdminScores({});
        setIsLoading(false);
      });
  }, [user?.id, companyId, reportId, category?.id, category?.questions]);

  // Handle score selection
  const handleRatingChange = (pointId: number, rating: string) => {
    setAdminScores((prevScores) => ({
      ...prevScores,
      [pointId]: rating,
    }));
  };

  // Submit scores to backend
  const submitChanges = async () => {
    console.log("🔹 Sending score submission request...");

    const token = sessionStorage.getItem("token");
    if (!token) {
      console.error("❌ No token found in session storage.");
      return;
    }

    if (!category?.id) {
      console.error("❌ Category ID is undefined.");
      return;
    }

    // Set submitting state to true to show loading animation
    setIsSubmitting(true);

    // 🔹 Convert rating strings to numbers, set missing scores as 0
    const convertedScores: { [pointId: number]: number } = {};
    Object.entries(adminScores).forEach(([pointId, rating]) => {
      const numericPointId = Number(pointId);
      if (!isNaN(numericPointId) && numericPointId > 0) {
        convertedScores[numericPointId] = ratingValues[rating] || 0;
      } else {
        console.warn(
          "⚠️ Invalid pointId detected:",
          pointId,
          rating,
          "→ Assigning default 0."
        );
        convertedScores[0] = 0;
      }
    });

    console.log(
      "✅ Cleaned Scores to Submit:",
      JSON.stringify(convertedScores, null, 2)
    );

    const url = `${API_BASE_URL}/api/point/${user?.id}/${companyId}/${reportId}/${category.id}/submit`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(convertedScores),
      });

      // Set submitting state to false when request completes
      setIsSubmitting(false);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(
          `❌ Failed to submit scores: ${response.status} - ${errorText}`
        );
      } else {
        console.log("✅ Scores submitted successfully!");
        // Show success popup
        setShowSuccessPopup(true);
        // Popup now only closes when user clicks the close button
        // Auto-hide removed
      }
    } catch (error) {
      console.error("❌ Error storing scores:", error);
      // Set submitting state to false on error
      setIsSubmitting(false);
    }
  };

  // Calculate rating totals for the current category
  const calculateRatingTotals = () => {
    const ratingTotals: { [key: string]: number } = {
      exceptional: 0,
      good: 0,
      basic: 0,
      "needs-improvement": 0,
      unsatisfactory: 0,
    };

    Object.values(adminScores).forEach((rating) => {
      if (rating in ratingTotals) {
        ratingTotals[rating] += 1;
      }
    });

    return ratingTotals;
  };

  // Calculate overall total score based on rating values
  const calculateOverallTotal = () => {
    return Object.entries(adminScores).reduce(
      (sum, [_, rating]) => sum + (ratingValues[rating] || 0),
      0
    );
  };

  // Get rating totals and overall total for UI
  const ratingTotals = calculateRatingTotals();
  const overallTotal = calculateOverallTotal();

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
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
      </div>

      <h2 className="evaluation-title">
        Evaluation: {category?.categoryName || "Select a Category"} for{" "}
        {decodedCompanyName}
      </h2>

      {/* Back Button */}
      <div className="back-homepage-container">
        <Link to="/AdminHomepage" className="back-homepage">
          ← Back to Admin Homepage
        </Link>
      </div>

      {isLoading ? (
        <LoadingAnimation text="Loading data..." size="large" />
      ) : (
        <div className="admin-categories-container">
          <CategoryList
            categories={categories.map((cat) => cat.categoryName)}
            currentCategory={category?.categoryName || ""}
            onSelectCategory={(selected) => {
              const selectedCategory = categories.find(
                (cat) => cat.categoryName === selected
              );
              setCategory(selectedCategory || null);
            }}
          />

          <EvaluationTable
            currentCategory={category?.categoryName || ""}
            evaluationPoints={category?.questions || []}
            adminScores={adminScores}
            onScoreChange={handleRatingChange}
            onSubmit={submitChanges}
            user={user}
            category={category}
            ratingTotals={ratingTotals}
            overallTotal={overallTotal}
            companyId={companyId}
            reportId={reportId} // Add this line
          />
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="popup-overlay">
          <div className="success-popup">
            <div className="popup-content">
              <div className="popup-icon">✓</div>
              <h3>Success!</h3>
              <p>
                You have successfully submitted the "
                {category?.categoryName || ""}" category of the Gap Analysis.
              </p>
              <button
                className="popup-close-btn"
                onClick={() => setShowSuccessPopup(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submitting Overlay - Using the new LoadingAnimation component */}
      {isSubmitting && (
        <div className="popup-overlay">
          <LoadingAnimation 
            text="Submitting data..." 
            size="large" 
            fullScreen={false} 
          />
        </div>
      )}
    </>
  );
};

export default AdminCategories;