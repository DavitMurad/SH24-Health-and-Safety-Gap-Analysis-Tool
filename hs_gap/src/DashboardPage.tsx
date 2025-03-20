import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; // Import Loader
import "./css/OverallHomepage.css";
import { Link, useNavigate } from "react-router-dom";
import "./css/DashboardPage.css";
// import { FaUserCircle } from "react-icons/fa";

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

    fetch("http://localhost:8080/api/categories", {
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
        `http://localhost:8080/api/companyreports/company/${companyId}/latest-report`,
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
          <div
            className="dropdown"
            style={{
              marginLeft: "auto",
              position: "relative",
              display: "inline-block",
              marginRight: "20px",
            }}
          >
            <button
              className="dropdown-btn"
              style={{
                display: "flex",
                visibility: "visible",
                backgroundColor: "#2aa9d7",
                color: "#ffffff",
                padding: "8px 15px",
                border: "none",
                fontFamily: "Montserrat, sans-serif",
                fontWeight: "bold",
                width: "200px",
                borderRadius: "25px",
                cursor: "pointer",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
              {user?.username || "Guest"}
            </button>
            <div
              className="dropdown-content"
              style={{
                display: "none", // Hidden by default
                position: "absolute",
                backgroundColor: "#f9f9f9",
                minWidth: "200px",
                boxShadow: "0px 8px 16px 0px rgba(0,0,0,0.2)",
                zIndex: 1,
                right: 0,
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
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

      {/* Add this CSS to ensure the dropdown works properly */}
      <style>
        {`
          /* This ensures the dropdown content appears on hover */
          .dropdown:hover .dropdown-content {
            display: block !important;
          }
          
          /* Style for dropdown items */
          .dropdown-item {
            color: black;
            padding: 12px 16px;
            text-decoration: none;
            display: block;
            text-align: left;
          }
          
          .dropdown-item:hover {
            background-color: #f1f1f1;
          }
        `}
      </style>
    </>
  );
}

export default Dashboard;
