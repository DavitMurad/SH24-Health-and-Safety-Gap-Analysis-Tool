import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; // Import Loader
import "./css/OverallHomepage.css";
import { Link, useNavigate } from "react-router-dom";
import "./css/DashboardPage.css";
import "./css/Dropdown.css"; // Import shared dropdown styles
// import { FaUserCircle } from "react-icons/fa";
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';

interface Category {
  id: number;
  categoryName: string;
  slug: string;
}

function Dashboard() {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const [cats, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true); // ✅ Add loading state
  const navigate = useNavigate();

  const normalizeSlug = (name: string) => {
    return name
      .replace(/H&S/gi, "") // Remove "H&S" (case insensitive)
      .replace(/\s+/g, "") // Remove all whitespace
      .toLowerCase(); // Convert to lowercase
  };

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    console.log("Token before API call:", token);

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== "CLIENT") {
        navigate(parsedUser.role === "ADMIN" ? "/AdminHomePage" : "/login");
      } else {
        setUser(parsedUser);
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    console.log("Token being sent:", token);

    if (!token) {
      console.error("No token found in session storage");
      return;
    }

    setLoading(true); // ✅ Start loading

    fetch(buildApiUrl(API_ENDPOINTS.CATEGORIES), {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setCategories(data);
        setLoading(false); // ✅ Stop loading
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
        setLoading(false);
      });
  }, []);

  // Slice categories into rows
  const row1 = Array.isArray(cats) ? cats.slice(0, 4) : [];
  const row2 = Array.isArray(cats) ? cats.slice(4, 8) : [];
  const row3 = Array.isArray(cats) ? cats.slice(8, 12) : [];

  // Logout handler
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  const handleViewSummary = () => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      const companyId = parsedUser.companyId;

      fetch(
        `${API_BASE_URL}/api/companyreports/company/${companyId}/latest-report`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          // Navigate to the summary page with the latest report ID
          navigate(`/ClientSummaryPage/${companyId}/${data.reportId}`);
        })
        .catch((error) => {
          console.error("Error fetching latest report:", error);
          alert("Could not fetch the latest report. Please try again.");
        });
    } catch (error) {
      console.error("Error parsing user data:", error);
      navigate("/login");
    }
  };

  return (
    <>
      {/* Show Loader while fetching */}
      {loading && <Loader />}

      {/* Add blur effect when loading */}
      <div className={loading ? "loading-blur" : ""}>
        {/* Navbar */}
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
                <Link className="dropdown-item" to="/PastSummaries">
                  Past Summaries
                </Link>
                <button className="dropdown-item" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="welcome-heading">
          Welcome to your dashboard, {user?.username || "Guest"}!
        </div>
        <div className="welcome-message">
          Click on a category to view results
        </div>

        {/* Category Buttons */}
        {cats.length === 0 ? (
          <p>No categories available</p>
        ) : (
          <>
            <div className="row1">
              {row1.map((cat, index) => (
                <button
                  className="btn btn-primary"
                  key={index}
                  onClick={() =>
                    navigate(`/categories/${normalizeSlug(cat.categoryName)}`)
                  }
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
            <div className="row2">
              {row2.map((cat, index) => (
                <button
                  className="btn btn-primary"
                  key={index}
                  onClick={() =>
                    navigate(`/categories/${normalizeSlug(cat.categoryName)}`)
                  }
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
            <div className="row3">
              {row3.map((cat, index) => (
                <button
                  className="btn btn-primary"
                  key={index}
                  onClick={() =>
                    navigate(`/categories/${normalizeSlug(cat.categoryName)}`)
                  }
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Summary Options */}
        <div className="summary-options">
          <button className="btn-summary" onClick={handleViewSummary}>
            View Summary
          </button>
          <Link className="btn-summary" to="#">
            Download Summary
          </Link>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
