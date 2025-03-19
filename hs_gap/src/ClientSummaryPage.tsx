import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./css/ClientSummaryPage.css";
import { FaArrowLeft } from "react-icons/fa";

const ClientSummaryPage: React.FC = () => {
  const [user, setUser] = useState<{
    id: number;
    username: string;
    companyId?: number;
  } | null>(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [evaluationData, setEvaluationData] = useState<
    {
      category: string;
      improvementActions?: { title: string; description: string }[];
      totalScore: string;
    }[]
  >([]);
  const { companyId, reportId } = useParams<{
    companyId: string;
    reportId: string;
  }>();

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("🔹 Checking User Authentication...");
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      console.warn("❌ No user found. Redirecting to login...");
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      console.log("✅ User Found:", parsedUser);

      if (parsedUser.role !== "ADMIN" && parsedUser.role !== "CLIENT") {
        navigate("/login");
      }

      if (!parsedUser.companyId) {
        console.error("❌ Missing companyId in user session.");
        return;
      }

      setUser(parsedUser);
    } catch (error) {
      console.error("❌ Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate]);
  useEffect(() => {
    const fetchEvaluationData = async () => {
      if (!companyId || !reportId) {
        console.error("❌ Missing companyId or reportId. Cannot fetch scores.");
        setError("Required parameters missing. Unable to fetch scores.");
        setLoading(false);
        return;
      }

      setLoading(true);
      const token = sessionStorage.getItem("token");

      console.log(
        "🔑 Token being used:",
        token ? "Token exists" : "No token found"
      );

      try {
        const response = await fetch(
          `http://localhost:8080/api/unified/categories-with-details/${companyId}/${reportId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        console.log("📡 Response status:", response.status);

        if (!response.ok) {
          const errorText = await response.text();
          console.error(
            `❌ HTTP error! Status: ${response.status}, Response: ${errorText}`
          );
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("✅ Fetched Evaluation Data:", data);

        if (!data || !Array.isArray(data)) {
          console.error("❌ Unexpected data format:", data);
          setError("Invalid response format.");
          setLoading(false);
          return;
        }

        // ✅ Extract and format improvement actions & scores
        const mappedData = data.map((category: any) => {
          const improvementActions =
            category.points
              ?.flatMap((point: any) =>
                point.improvementActions?.map((action: any) => ({
                  pointId: point.pointId,
                  pointTitle: point.title || "No Description Available",
                  description: action.description || "No Action Provided",
                }))
              )
              .filter(Boolean) || [];

          return {
            category: category.categoryName || "Unknown Category",
            improvementActions:
              improvementActions.length > 0 ? improvementActions : undefined,
            totalScore: category.overallCategoryScore
              ? `${Math.round(category.overallCategoryScore * 10)}/50`
              : "N/A",
          };
        });

        console.log("✅ Mapped Evaluation Data:", mappedData);
        setEvaluationData(mappedData);
      } catch (error) {
        console.error("❌ Error fetching evaluation data:", error);
        setError("Failed to fetch evaluation data.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluationData();
  }, [companyId, reportId]);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {user?.username || "Guest"}
            </button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/DashboardPage">
                Dashboard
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

      {/* Page Header */}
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

        {/* Loading & Error Handling */}
        {loading ? (
          <p>Loading data...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : evaluationData.length === 0 ? (
          <p className="no-data-text">⚠️ No reports available.</p>
        ) : (
          <table className="summary-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Improvement Details</th>
                <th>Total Score</th>
              </tr>
            </thead>
            <tbody>
              {evaluationData.map((row, index) => (
                <tr key={index}>
                  <td>{row.category}</td>
                  <td>
                    {row.improvementActions ? (
                      <Link
                        to={`/ClientImprovementDetail/${encodeURIComponent(
                          row.category.replace(/&/g, "and")
                        )}`}
                        state={{ improvementActions: row.improvementActions }}
                        className="view-link"
                      >
                        See Improvement Actions
                      </Link>
                    ) : (
                      "No Improvement Available"
                    )}
                  </td>
                  <td>{row.totalScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default ClientSummaryPage;
