import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import PieChart from "./Component/PieChart";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./css/AdminSummaryPage.css";
import { FaArrowLeft, FaUserCircle } from "react-icons/fa";

const AdminSummaryPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const { companyName } = useParams(); // ✅ Extract companyName
  const navigate = useNavigate();

  useEffect(() => {
    console.log("AdminSummaryPage - Extracted Company Name:", companyName);
    
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
        console.log("No user found, redirecting to login");
        navigate("/login");
        return;
    }

    try {
        const parsedUser = JSON.parse(storedUser);
        console.log("AdminSummaryPage - Parsed User Role:", parsedUser.role);

        if (parsedUser.role !== "ADMIN") {
            console.log("Redirecting to /dashboard (CLIENT detected)");
            navigate("/dashboard");
        }
    } catch (error) {
        console.error("AdminSummaryPage - Error parsing user data:", error);
        sessionStorage.clear();
        navigate("/login");
    }
}, [navigate, companyName]);


  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
};

  const handleBackNavigation = () => {
    navigate("/adminhomepage");
  };



  const [activeTab, setActiveTab] = useState("overallScore");

  const tableData = [
    {
      category: "H&S Policy",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Management",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Documented System",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Meetings",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Performance Measurement",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Committee & Representatives",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Investigation Process",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Incident Reporting",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Training Plan",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "Risk Management Process",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Audit & Inspection Process",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
    {
      category: "H&S Improvement Planning",
      exceptional: 10,
      good: 8,
      basic: 6,
      needsImprovement: 4,
      unsatisfactory: 2,
      totalScore: "30/50",
      link: "#",
    },
  ];

  const getComplianceLevelTotals = () => {
    const levelTotals = {
      Exceptional: 0,
      Good: 0,
      Basic: 0,
      NeedsImprovement: 0,
      Unsatisfactory: 0,
    };

    tableData.forEach((row) => {
      levelTotals.Exceptional += row.exceptional;
      levelTotals.Good += row.good;
      levelTotals.Basic += row.basic;
      levelTotals.NeedsImprovement += row.needsImprovement;
      levelTotals.Unsatisfactory += row.unsatisfactory;
    });

    return levelTotals;
  };

  const complianceLevelData = Object.entries(getComplianceLevelTotals()).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const renderContent = () => {
    if (activeTab === "overallScore") {
      return (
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
              {tableData.map((row, index) => (
                <tr key={index}>
                  <td>
                    <Link to={row.link} className="category-link">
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
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (activeTab === "graphs") {
      return (
        <>
          <h3 className="graph-title">Scores Breakdown</h3>
          <div className="chart-container">
            <PieChart width={1000} height={400} data={complianceLevelData} />
          </div>
        </>
      );
    }
  };

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              <FaUserCircle size={20} className="user-icon-margin" />
              {user?.username || "Admin"}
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
      <div className="header">
        <div className="back-arrow" onClick={handleBackNavigation}>
          <FaArrowLeft />
        </div>
        <h2 className="name">{companyName}</h2>
      </div>
      <div className="tabs">
        <button
          className={`overallscore-btn ${
            activeTab === "overallScore" ? "active" : ""
          }`}
          onClick={() => setActiveTab("overallScore")}
        >
          Overall Score
        </button>
        <button
          className={`graphs-btn ${activeTab === "graphs" ? "active" : ""}`}
          onClick={() => setActiveTab("graphs")}
        >
          Graphs
        </button>
      </div>
      {renderContent()}
    </>
  );
};

export default AdminSummaryPage;
