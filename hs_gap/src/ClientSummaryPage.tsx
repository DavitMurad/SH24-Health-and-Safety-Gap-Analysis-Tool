import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import "./css/ClientSummaryPage.css";
import { FaArrowLeft, FaUserCircle } from "react-icons/fa";

const ClientSummaryPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    () => {
      const storedUser = sessionStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    }
  );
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

  const mockScores = [
    { id: 1.0, element: "H&S Policy", score: "20/50" },
    { id: 2.0, element: "H&S Management", score: "19/50" },
    { id: 3.0, element: "H&S Documented System", score: "21/50" },
    { id: 4.0, element: "H&S Meetings", score: "24/50" },
    { id: 5.0, element: "H&S Performance Measurement", score: "16/50" },
    { id: 6.0, element: "H&S Committee & Representatives", score: "20/50" },
    { id: 7.0, element: "H&S Incident Investigation Process", score: "22/50" },
    { id: 8.0, element: "H&S Incident Reporting Process", score: "25/50" },
    { id: 9.0, element: "H&S Training Plan", score: "29/50" },
    { id: 10.0, element: "Risk Management Process", score: "28/50" },
    { id: 11.0, element: "H&S Audit & Inspection Process", score: "20/50" },
    { id: 12.0, element: "H&S Improvement Planning", score: "19/50" },
  ];

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              <FaUserCircle size={20} className="user-icon-margin" />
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
      <div className="summary-container">
        <div className="summary-header">
          <div
            className="back-arr"
            data-testid="back-button"
            onClick={() => navigate("/DashboardPage")}
          >
            <FaArrowLeft />
          </div>
          <h2>Summary</h2>
          <button className="download-summary">Download Summary</button>
          <button
            className="view-graph"
            onClick={() => navigate("/UserGraphSummary")}
          >
            View Graph
          </button>
        </div>

        {/* Table Format */}
        <table className="summary-table">
          <thead>
            <tr>
              <th>Element No.</th>
              <th>GAP Element</th>
              <th>Improvement Details</th>
              <th>Total Score</th>
            </tr>
          </thead>
          <tbody>
            {mockScores.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.element}</td>
                <td>
                  <Link
                    to={`/ClientSummaryPage/${encodeURIComponent(
                      item.element.replace(/\s+/g, "-")
                    )}`}
                    className="view-link"
                  >
                    View
                  </Link>
                </td>

                <td>{item.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ClientSummaryPage;
