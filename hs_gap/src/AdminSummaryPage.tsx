import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { FaArrowLeft } from "react-icons/fa";
import "./css/AdminSummaryPage.css";

const AdminSummaryPage: React.FC = () => {
  const [user, setUser] = useState<{
    id?: number;
    username: string;
    role: string;
  } | null>(null);
  const navigate = useNavigate();
  const { companyName } = useParams();
  const location = useLocation();

  // Extract state from location
  const { companyId, reportId: initialReportId } = location.state || {};
  const [reportId, setReportId] = useState<number | null>(initialReportId);

  const [currentYear] = useState<number>(new Date().getFullYear());
  const [reportYear, setReportYear] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [evaluationData, setEvaluationData] = useState<any[]>([]);

  // User and auth effect
  useEffect(() => {
    console.log("AdminSummaryPage - Initial State:", {
      companyName,
      companyId,
      reportId: initialReportId,
    });

    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== "ADMIN") {
        navigate("/dashboard");
      } else {
        setUser(parsedUser);
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate, companyName, companyId, initialReportId]);

  // Fetch latest report ID if none provided
  useEffect(() => {
    const fetchLatestReportId = async () => {
      if (reportId || !companyId) return;

      const token = sessionStorage.getItem("token");
      if (!token) return;

      try {
        console.log("Fetching latest report ID for company:", companyId);
        const response = await fetch(
          `http://localhost:8080/api/companyreports/company/${companyId}/latest-report`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!response.ok) {
          console.error("Failed to fetch latest report ID:", response.status);
          return;
        }

        const data = await response.json();
        if (data.reportId) {
          console.log("Latest report ID found:", data.reportId);
          setReportId(data.reportId);
        }
      } catch (error) {
        console.error("Error fetching latest report ID:", error);
      }
    };

    fetchLatestReportId();
  }, [companyId, reportId]);

  // Fetch report year
  useEffect(() => {
    const fetchReportYear = async () => {
      if (!reportId) {
        console.warn("No reportId found!");
        return;
      }

      const token = sessionStorage.getItem("token");
      if (!token) return;

      try {
        const response = await fetch(
          `http://localhost:8080/api/companyreports/reports/${reportId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!response.ok) return;

        const data = await response.json();
        if (data.year) {
          console.log("Report Year:", data.year);
          setReportYear(data.year);
        }
      } catch (error) {
        console.error("Error fetching report year:", error);
      }
    };

    fetchReportYear();
  }, [reportId]);

  // Fetch Evaluation Data
  useEffect(() => {
    const fetchEvaluationData = async () => {
      if (!companyId || !reportId) {
        setLoading(false);
        return;
      }

      setLoading(true);
      const token = sessionStorage.getItem("token");
      if (!token) return;

      try {
        console.log(
          `Trying to fetch data for company ${companyId} and report ${reportId}`
        );
        const endpoint = `http://localhost:8080/api/categories/details/${companyId}/${reportId}`;

        const response = await fetch(endpoint, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          // Try fallback endpoint if available
          const fallbackEndpoint = `http://localhost:8080/api/categories/details/${companyId}`;
          const fallbackResponse = await fetch(fallbackEndpoint, {
            headers: { Authorization: `Bearer ${token}` },
          });

          if (!fallbackResponse.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }

          const data = await fallbackResponse.json();
          processData(data);
        } else {
          const data = await response.json();
          processData(data);
        }
      } catch (error) {
        console.error("Error fetching evaluation data:", error);
        setError("Failed to load evaluation data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    const processData = (data: any) => {
      if (!Array.isArray(data)) {
        setError("Invalid data format received from server");
        return;
      }

      const mappedData = data.map((item) => {
        // Get the scores object
        const scores = item.scores || {};

        // Count the number of items in each category instead of sum
        return {
          category: item.categoryName || "Unknown",
          exceptional: scores.exceptionalCount || 0, // Number of exceptional items
          good: scores.goodCount || 0, // Number of good items
          basic: scores.basicCount || 0, // Number of basic items
          needsImprovement: scores.needsImprovementCount || 0, // Number of needs improvement items
          unsatisfactory: scores.unsatisfactoryCount || 0, // Number of unsatisfactory items
          totalScore: `${item.totalScore || 0}/50`, // Total score remains the same
        };
      });

      setEvaluationData(mappedData);
      console.log("Processed data:", mappedData);
    };

    fetchEvaluationData();
  }, [companyId, reportId]);

  const handleEditSummary = async () => {
    if (!companyId) {
      alert("Missing company ID. Cannot proceed.");
      return;
    }

    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Not authenticated. Please log in again.");
      navigate("/login");
      return;
    }

    try {
      const storedUser = sessionStorage.getItem("user");
      const parsedUser = storedUser ? JSON.parse(storedUser) : null;
      const userId = parsedUser?.id;

      if (!userId) {
        alert("User information is incomplete. Please log in again.");
        navigate("/login");
        return;
      }

      let targetReportId = reportId;

      if (reportYear && reportYear < currentYear) {
        console.log("Creating new report for current year");

        const response = await fetch(
          "http://localhost:8080/api/companyreports/newReport",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              cid: companyId,
              user: userId,
              year: currentYear,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to create new report");
        }

        const newReport = await response.json();
        console.log("New report created:", newReport);
        targetReportId = newReport.report.id;
      }

      // Navigate to edit page
      navigate(`/AdminCategories/company/${companyName}`, {
        state: { companyId, reportId: targetReportId },
      });
    } catch (error) {
      console.error("Error preparing to edit summary:", error);
      alert("An error occurred. Please try again.");
    }
  };

  // Function to handle graphs button click - navigate to the graph dashboard
  const navigateToGraphs = () => {
    if (!companyId) {
      alert("Missing company information. Cannot display graphs.");
      return;
    }

    // Using updated route path to avoid routing conflicts
    navigate(`/admin/company-graphs/${encodeURIComponent(companyName || "")}`, {
      state: { companyId, reportId },
    });
  };

  // Function to handle graphs button click - navigate to the graph dashboard
  const navigateToGraphs = () => {
    if (!companyId) {
      alert("Missing company information. Cannot display graphs.");
      return;
    }
    
    // Using updated route path to avoid routing conflicts
    navigate(`/admin/company-graphs/${encodeURIComponent(companyName || '')}`, {
      state: { companyId, reportId }
    });
  };

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {user?.username || "Admin"}
            </button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/OverallHomepage">
                Home Page
              </Link>
              <Link className="dropdown-item" to="/DashboardPage">
                Dashboard
              </Link>
              <button
                className="dropdown-item"
                onClick={() => {
                  sessionStorage.removeItem("user");
                  sessionStorage.removeItem("token");
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="header">
        <div
          className="back-arrow"
          onClick={() => navigate("/adminhomepage")}
          data-testid="back"
        >
          <FaArrowLeft />
        </div>
        <h2 className="name">
          {companyName}
          {reportYear && reportYear < currentYear && (
            <span
              style={{
                fontSize: "14px",
                color: "#d9534f",
                marginLeft: "10px",
                fontStyle: "italic",
              }}
            >
              (Report from {reportYear})
            </span>
          )}
        </h2>
      </div>

      <div className="tabs">
        <button className="overallscore-btn active">Overall Score</button>
<<<<<<< HEAD
        <button 
          className="graphs-btn"
          onClick={navigateToGraphs}
        >
=======
        <button className="graphs-btn" onClick={navigateToGraphs}>
>>>>>>> origin/main
          Graphs
        </button>
        <button
          className="edit-summary-btn"
          onClick={() =>
            navigate(`/AdminCategories/company/${companyName}`, {
              state: { companyId, reportId }, // ✅ Pass correct IDs
            })
          }
        >
          Edit Summary
        </button>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading data...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-message">{error}</p>
        </div>
      ) : (
        <div className="tab-content">
          <table className="score-table">
            <thead>
              <tr>
                <th></th>
                <th className="ec">Exceptional Compliance</th>
                <th className="gc">Good Compliance</th>
                <th className="bc">Basic Compliance</th>
                <th className="ni">Needs Improvement</th>
                <th className="u">Unsatisfactory</th>
                <th>Total Score</th>
              </tr>
            </thead>
            <tbody>
              {evaluationData.length > 0 ? (
                evaluationData.map((row, index) => (
                  <tr key={index}>
                    <td>
                      <Link to="#" className="category-link">
                        {row.category}
                      </Link>
                    </td>
                    <td>{row.exceptional}</td>
                    <td>{row.good}</td>
                    <td>{row.basic}</td>
                    <td>{row.needsImprovement}</td>
                    <td>{row.unsatisfactory}</td>
                    <td>{row.totalScore}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7}>
                    No evaluation data available. Please submit a summary.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default AdminSummaryPage;