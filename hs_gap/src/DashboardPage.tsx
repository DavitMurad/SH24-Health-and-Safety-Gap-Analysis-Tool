import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import { Link, useNavigate } from "react-router-dom";
import "./css/DashboardPage.css";
import { FaUserCircle } from "react-icons/fa";

interface Category {
  id: number;
  categoryName: string;
  slug: string;
}

function Dashboard() {
  const [user, setUser] = useState<{ username: string; email: string } | null>(null);
  const [cats, setCategories] = useState<Category[]>([]);
  const navigate = useNavigate();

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
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, [sessionStorage.getItem("token")]); // Ensure updates on token change

  // Slice categories into rows
  const row1 = cats.slice(0, 4);
  const row2 = cats.slice(4, 8);
  const row3 = cats.slice(8, 12);
  const sumOps = ["View Summary", "Download Summary"];

  // Logout handler
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown" style={{ marginLeft: "auto" }}>
          <button className="dropdown-btn">
            <FaUserCircle size={20} className="user-icon-margin" />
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

      {/* Welcome Message */}
      <div className="welcome-heading">
        Welcome to your dashboard, {user?.username || "Guest"}!
      </div>
      <div className="welcome-message">Click on a category to view results</div>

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
                onClick={() => navigate(`/categories/${cat.slug}`)}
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
                onClick={() => navigate(`/categories/${cat.slug}`)}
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
                onClick={() => navigate(`/categories/${cat.slug}`)}
              >
                {cat.categoryName}
              </button>
            ))}
          </div>
        </>
      )}

      {/* Summary Options */}
      <div className="summary-options">
        {sumOps.map((option, index) => (
          <button
            className="btn btn-summary"
            type="button"
            key={index}
            onClick={() => navigate("/UserGraphSummary")} // Navigate to UserSummary page
          >
            {option}
          </button>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
