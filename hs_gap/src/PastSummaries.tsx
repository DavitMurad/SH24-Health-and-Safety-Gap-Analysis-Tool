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
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import "./css/PastSummaries.css";
// import { FaUserCircle } from "react-icons/fa";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

function PastSummaries() {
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

  // Sample data for the chart
  const chartData = [
    { year: "2022", value: 75 },
    { year: "2023", value: 65 },
    { year: "2024", value: 90 },
  ];

  return (
    <>
      {/* Navbar container */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown dropdown-auto-left">
          {/* Dropdown button with user profile icon */}
          <button className="dropdown-btn">
            {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
            {user?.username || "Guest"}
          </button>
          {/* Dropdown content */}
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

      {/* Past Summaries Content */}
      <div className="past-summaries-container">
        <div className="past-left">
          <h1 className="company-title">Company 1</h1>
          <h2 className="past-summary-title">Past Summary</h2>
          <Link
            to="/SummaryPage/2024"
            className="summary-block"
            style={{ textDecoration: "none", color: "black" }}
          >
            2024 Summary
          </Link>
          <Link
            to="/SummaryPage/2023"
            className="summary-block"
            style={{ textDecoration: "none", color: "black" }}
          >
            2023 Summary
          </Link>
          <Link
            to="/SummaryPage/2022"
            className="summary-block"
            style={{ textDecoration: "none", color: "black" }}
          >
            2022 Summary
          </Link>
        </div>
        <div className="past-right">
          <LineChart
            width={800}
            height={450}
            data={chartData}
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
              dataKey="value"
              stroke="#2aa9d7"
              strokeWidth={3}
            />
          </LineChart>
        </div>
      </div>
    </>
  );
}

export default PastSummaries;
