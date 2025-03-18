import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Component/Navbar";
// import { FaUserCircle } from "react-icons/fa";
import "./css//UserGraphSummary.css";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

// Import Recharts components
import {
  PieChart,
  Pie,
  Tooltip as RechartsTooltip,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

// Define the user interface
interface User {
  username: string;
  email: string;
  role: string;
}

const UserGraphSummary: React.FC = () => {
  // State to store the logged-in user
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  // Authentication check (redirect to login if not authenticated)
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser) as User;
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

  // Data for the Pie (Doughnut-like) Chart
  const pieData = [
    { name: "Exceptional", value: 40 },
    { name: "Good", value: 30 },
    { name: "Basic", value: 15 },
    { name: "Improvement", value: 10 },
    { name: "Unsatisfactory", value: 5 },
  ];
  const pieColors = ["#4caf50", "#8bc34a", "#ffeb3b", "#ff9800", "#f44336"];

  // Data for the Bar Chart
  const barData = [
    { metric: "Metric A", value: 65 },
    { metric: "Metric B", value: 59 },
    { metric: "Metric C", value: 80 },
    { metric: "Metric D", value: 81 },
  ];

  // Data for the Line Chart
  const lineData = [
    { week: "Week 1", value: 10 },
    { week: "Week 2", value: 30 },
    { week: "Week 3", value: 45 },
    { week: "Week 4", value: 70 },
  ];

  // Logout handler
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  // Back button handler: Navigates back in history
  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="user-graph-summary-page">
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown" style={{ marginLeft: "auto" }}>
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

      {/* Back Button */}
      <div className="back-button-container">
        <button className="back-button" onClick={handleBack}>
          &larr; Back
        </button>
      </div>

      {/* Page Heading */}
      <div className="welcome-heading">
        User Graph Summary Page for {user?.username || "Guest"}
      </div>

      {/* Charts Container */}
      <div className="charts-container">
        {/* Pie Chart */}
        <div className="chart-section">
          <h2>Score Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60} // Creates the doughnut effect
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="chart-section">
          <h2>Performance Metrics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={barData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis />
              <RechartsTooltip />
              <Legend />
              <Bar dataKey="value" fill="#2196f3" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="chart-section">
          <h2>Progress Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={lineData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <RechartsTooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#9c27b0"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default UserGraphSummary;
