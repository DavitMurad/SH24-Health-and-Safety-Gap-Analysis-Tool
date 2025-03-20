import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; // Import the Loader component
import "./css/PastSummaries.css";
import { API_BASE_URL } from "./data/url";

interface ReportSummary {
  year: number;
  companyId: number;
  reportId: number | null;
  title: string;
}

const PastSummaries: React.FC = () => {
  const [user, setUser] = useState<{
    username: string;
    email: string;
    companyId: number;
  } | null>(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [reports, setReports] = useState<ReportSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      console.warn("No user found. Redirecting to login...");
      navigate("/login");
      return;
    }
    fetchReports(user.companyId);
  }, [user, navigate]);

  // ✅ Fetch Reports from Backend
  const fetchReports = async (companyId: number) => {
    setLoading(true);
    try {
      const token = sessionStorage.getItem("token");
      const response = await fetch(
        `${API_BASE_URL}/api/companyreports/company/${companyId}/reports`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data: ReportSummary[] = await response.json();
      setReports(data);
      console.log("✅ Fetched Reports:", data);
    } catch (error: any) {
      console.error("❌ Error fetching reports:", error.message);
      setError("Failed to load reports.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Generate chart data for scores over time
  const getChartData = () => {
    // If reports don't have scores, we'll use a placeholder value
    // In a real implementation, you'd extract actual scores from the reports
    return reports.map((report) => ({
      year: report.year,
      score: 50, // This would be replaced with actual report scores
    }));
  };

  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      {/* Show the loader when loading is true */}
      {loading && <Loader />}

      <div className="navbar">
        <Navbar />
        <div className="dropdown dropdown-auto-left">
          <button className="dropdown-btn">{user?.username || "Guest"}</button>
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

      <div className="past-summaries-container">
        <div className="past-left">
          <h1 className="company-title">Company {user?.companyId}</h1>
          <h2 className="past-summary-title">Past Reports</h2>

          {error ? (
            <div className="error-message">{error}</div>
          ) : !loading && reports.length === 0 ? (
            <p className="no-reports-message">No past reports available.</p>
          ) : !loading && (
            <div className="reports-list">
              {reports.map((report) => (
                <Link
                  key={report.reportId}
                  to={`/ClientSummaryPage/${report.companyId}/${report.reportId}`}
                  className="summary-block"
                >
                  <div className="report-year">{report.year}</div>
                  <div className="report-title">
                    {report.title || `Report ${report.year}`}
                  </div>
                  {report.reportId ? null : (
                    <div className="report-status">No data available</div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* ✅ Dynamic Chart with actual data - Only show when data is loaded */}
        {!loading && reports.length > 0 && (
          <div className="past-right">
            <LineChart
              width={800}
              height={450}
              data={getChartData()}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#d0d0d0" />
              <XAxis
                dataKey="year"
                tick={{ fill: "#333", fontSize: 12 }}
                axisLine={{ stroke: "#333" }}
              />
              <YAxis
                tick={{ fill: "#333", fontSize: 12 }}
                axisLine={{ stroke: "#333" }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#333", fontWeight: "bold" }}
              />
              <Legend wrapperStyle={{ top: -10 }} />
              <Line
                type="monotone"
                dataKey="score"
                name="Report Score"
                stroke="#2aa9d7"
                strokeWidth={3}
              />
            </LineChart>
          </div>
        )}
      </div>
    </>
  );
};

export default PastSummaries;