import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "../Component/Navbar";
import { FaArrowLeft, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../css/SummaryPage.css";

// Define the SummaryData type
type SummaryData = {
  id: number;
  element: string;
  score: string;
};

// Type for the yearData object with dynamic keys ("2022", "2023", etc.)
type YearData = {
  [key: string]: SummaryData[]; // This allows any string (like "2022", "2023") to index the object
};

// Define the yearData object with different years
const yearData: YearData = {
  "2022": [
    { id: 1.0, element: "Policy", score: "19/50" },
    { id: 2.0, element: "Management", score: "19/50" },
    { id: 4.0, element: "Meetings", score: "20/50" },
    { id: 7.0, element: "Investigation Process", score: "15/50" },
    { id: 8.0, element: "Incident Reporting", score: "12/50" },
    { id: 9.0, element: "Documented System", score: "15/50" },
    { id: 10.0, element: "Performance Measurement", score: "17/50" },
    { id: 3.0, element: "Committee & Representatives", score: "20/50" },
    { id: 5.0, element: "Training Plan", score: "22/50" },
    { id: 11.0, element: "H&S Improvement Plan", score: "24/50" },
    { id: 12.0, element: "Risk Management Process", score: "17/50" },
    { id: 13.0, element: "Audit & Inspection Process", score: "17/50" },
  ],
  "2023": [
    { id: 1.0, element: "Policy", score: "21/50" },
    { id: 2.0, element: "Management", score: "22/50" },
    { id: 4.0, element: "Meetings", score: "23/50" },
    { id: 7.0, element: "Investigation Process", score: "18/50" },
    { id: 8.0, element: "Incident Reporting", score: "14/50" },
    { id: 9.0, element: "Documented System", score: "17/50" },
    { id: 10.0, element: "Performance Measurement", score: "19/50" },
    { id: 3.0, element: "Committee & Representatives", score: "22/50" },
    { id: 5.0, element: "Training Plan", score: "25/50" },
    { id: 11.0, element: "H&S Improvement Plan", score: "26/50" },
    { id: 12.0, element: "Risk Management Process", score: "20/50" },
    { id: 13.0, element: "Audit & Inspection Process", score: "20/50" },
  ],
  "2024": [
    { id: 1.0, element: "Policy", score: "25/50" },
    { id: 2.0, element: "Management", score: "28/50" },
    { id: 4.0, element: "Meetings", score: "30/50" },
    { id: 7.0, element: "Investigation Process", score: "22/50" },
    { id: 8.0, element: "Incident Reporting", score: "20/50" },
    { id: 9.0, element: "Documented System", score: "22/50" },
    { id: 10.0, element: "Performance Measurement", score: "24/50" },
    { id: 3.0, element: "Committee & Representatives", score: "28/50" },
    { id: 5.0, element: "Training Plan", score: "30/50" },
    { id: 11.0, element: "H&S Improvement Plan", score: "32/50" },
    { id: 12.0, element: "Risk Management Process", score: "26/50" },
    { id: 13.0, element: "Audit & Inspection Process", score: "27/50" },
  ],
};

function SummaryPage() {
  const { year } = useParams<{ year: string }>(); // Retrieve year from URL
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  const summaryData = year ? yearData[year] : [];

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

      {/* Summary Page Content */}
      <div className="summary-container">
        <div className="summary-header">
          <div
            className="back-arr"
            data-testid="back-button"
            onClick={() => navigate("/PastSummaries")}
          >
            <FaArrowLeft />
          </div>
          <h2>{year} Summary</h2>
          <button className="download-summary">Download Summary</button>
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
            {summaryData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.element}</td>
                <td>
                  <Link
                    to={`/improvement/${item.id}`}
                    className="summary-view-link"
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
}

export default SummaryPage;
