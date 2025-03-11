import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { categories, evaluations } from "./data/evaluationData";
import { FaArrowLeft, FaUserCircle } from "react-icons/fa";
import Navbar from "./Component/Navbar";
import "./css/CategoryPage.css";

interface Category {
  id: number;
  categoryName: string;
  slug: string;
}

function CategoryPage() {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    () => {
      const storedUser = sessionStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    }
  );
  const { slug } = useParams();
  const [category, setCategory] = useState<Category | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Checking User Authentication...");
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      console.warn("No user found. Redirecting to login...");
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      console.log("User Found:", parsedUser);

      if (parsedUser.role !== "ADMIN" && parsedUser.role !== "CLIENT") {
        navigate("/login");
      }
      setUser(parsedUser);
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, []);
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  // Normalize the slugs: Remove "H&S", any special characters like "&", and handle specific cases
  const normalizeSlug = (slug: string) => {
    const normalized = slug
      .replace(/^h&s/i, "")
      .replace(/&/g, "")
      .replace(/\s+/g, "")
      .toLowerCase();

    // Handle specific cases
    const exceptions: { [key: string]: string } = {
      improvementplanning: "improvementplan",
      incidentreportingprocess: "incidentreporting",
      incidentinvestigationprocess: "investigationprocess",
    };

    return exceptions[normalized] || normalized;
  };

  useEffect(() => {
    if (slug) {
      // Normalize the current slug from the URL
      const normalizedSlug = normalizeSlug(slug);

      // Find the category name in categories and normalize the name as well
      const matchingCategory = categories.find((category) => {
        const normalizedCategory = normalizeSlug(category);
        return normalizedCategory === normalizedSlug;
      });

      if (matchingCategory) {
        setCategory({
          id: 1,
          categoryName: matchingCategory,
          slug: matchingCategory.toLowerCase(),
        });
      }
    }
  }, [slug]);

  const selectedEvaluations = evaluations[category?.categoryName || ""] || [];

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
              {user?.username || "Guest"}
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

      <div className="summary-header">
        <div
          className="back-arr"
          data-testid="back-button"
          onClick={() => navigate("/DashboardPage")}
        >
          <FaArrowLeft />
        </div>
        <h2>{category?.categoryName}</h2>
      </div>
      <div className="client-categories-container">
        <div className="client-categories-left">
          <h2 className="client-categories-header">Categories</h2>
          <ul className="client-categories-list">
            {/* List Categories */}
            {categories.map((categoryName, index) => {
              // Normalize category name when clicked
              const categorySlug = normalizeSlug(categoryName);
              return (
                <li
                  key={index}
                  className={`client-category-item ${
                    selectedCategory === categorySlug ? "selected" : ""
                  }`}
                  onClick={() => {
                    setSelectedCategory(categorySlug); // Set the selected category
                    navigate(`/categories/${categorySlug}`); // Navigate to the normalized category page
                  }}
                >
                  {categoryName}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="client-categories-right">
          <h2 className="client-category-right-header">
            Evaluation: {category?.categoryName}
          </h2>
          <div className="client-rating-header">
            <span className="client-rating-label">Evaluation Point</span>
            <span className="client-rating-label">
              Exceptional Compliance (Score 5)
            </span>
            <span className="client-rating-label">
              Good Compliance (Score 4)
            </span>
            <span className="client-rating-label">
              Basic Compliance (Score 3)
            </span>
            <span className="client-rating-label">
              Needs Improvement (Score 2)
            </span>
            <span className="client-rating-label">
              Unsatisfactory (Score 1)
            </span>
            <span className="client-rating-label">Evidence By</span>
            <span className="client-rating-label">Improvement Action</span>
          </div>

          {/* Render Evaluation Points dynamically */}
          {selectedEvaluations.map((point, index) => (
            <div key={index} className="client-rating-row">
              <div className="client-rating-description">{point.title}</div>
              <div className="client-rating-cell exceptional">5</div>
              <div className="client-rating-cell good"></div>
              <div className="client-rating-cell basic"></div>
              <div className="client-rating-cell needs-improvement"></div>
              <div className="client-rating-cell unsatisfactory"></div>
              <div className="client-rating-cell evidence">
                <Link
                  to={`/view-evidence/${category?.slug}/${point.id}`}
                  className="btn evidence-btn"
                >
                  View
                </Link>
              </div>
              <div className="client-rating-cell summary">
                <Link
                  to={`/view-improvement-action/${category?.slug}/${point.id}`}
                  className="btn improvement-btn"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CategoryPage;
