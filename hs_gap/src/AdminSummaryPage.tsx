// import React, { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import Navbar from "./Component/Navbar";
// import PieChart from "./Component/PieChart";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import "./css/AdminSummaryPage.css";
// // import { FaArrowLeft, FaUserCircle } from "react-icons/fa";

// const AdminSummaryPage: React.FC = () => {
//   const [user, setUser] = useState<{ username: string; role: string } | null>(
//     null
//   );
//   const [loading, setLoading] = useState(true);
//   const { companyName } = useParams();
//   const navigate = useNavigate();

//   useEffect(() => {
//     console.log("AdminSummaryPage - Extracted Company Name:", companyName);

//     const storedUser = sessionStorage.getItem("user");
//     if (!storedUser) {
//       navigate("/login");
//       return;
//     }

//     try {
//       const parsedUser = JSON.parse(storedUser);

//       if (parsedUser.role !== "ADMIN") {
//         navigate("/dashboard");
//       }
//     } catch (error) {
//       sessionStorage.clear();
//       navigate("/login");
//     }
//   }, [navigate, companyName]);

//   const handleLogout = () => {
//     sessionStorage.removeItem("user");
//     sessionStorage.removeItem("token");
//     navigate("/login");
//   };

//   const handleBackNavigation = () => {
//     navigate("/adminhomepage");
//   };

//   const [activeTab, setActiveTab] = useState("overallScore");

//   const tableData = [
//     {
//       category: "H&S Policy",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Management",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Documented System",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Meetings",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Performance Measurement",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Committee & Representatives",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Investigation Process",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Incident Reporting",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Training Plan",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "Risk Management Process",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Audit & Inspection Process",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//     {
//       category: "H&S Improvement Planning",
//       exceptional: 10,
//       good: 8,
//       basic: 6,
//       needsImprovement: 4,
//       unsatisfactory: 2,
//       totalScore: "30/50",
//       link: "#",
//     },
//   ];

//   const getComplianceLevelTotals = () => {
//     const levelTotals = {
//       Exceptional: 0,
//       Good: 0,
//       Basic: 0,
//       NeedsImprovement: 0,
//       Unsatisfactory: 0,
//     };

//     tableData.forEach((row) => {
//       levelTotals.Exceptional += row.exceptional;
//       levelTotals.Good += row.good;
//       levelTotals.Basic += row.basic;
//       levelTotals.NeedsImprovement += row.needsImprovement;
//       levelTotals.Unsatisfactory += row.unsatisfactory;
//     });

//     return levelTotals;
//   };

//   const complianceLevelData = Object.entries(getComplianceLevelTotals()).map(
//     ([name, value]) => ({
//       name,
//       value,
//     })
//   );

//   const renderContent = () => {
//     if (activeTab === "overallScore") {
//       return (
//         <div className="tab-content">
//           <table className="score-table">
//             <thead>
//               <tr>
//                 <th></th>
//                 <th className="ec">Exceptional Compliance</th>
//                 <th className="gc">Good Compliance</th>
//                 <th className="bc">Basic Compliance</th>
//                 <th className="ni">Needs Improvement</th>
//                 <th className="u">Unsatisfactory</th>
//                 <th>Total Score</th>
//               </tr>
//             </thead>
//             <tbody>
//               {tableData.map((row, index) => (
//                 <tr key={index}>
//                   <td>
//                     <Link to={row.link} className="category-link">
//                       {row.category}
//                     </Link>
//                   </td>
//                   <td>{row.exceptional}</td>
//                   <td>{row.good}</td>
//                   <td>{row.basic}</td>
//                   <td>{row.needsImprovement}</td>
//                   <td>{row.unsatisfactory}</td>
//                   <td>{row.totalScore}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       );
//     } else if (activeTab === "graphs") {
//       return (
//         <>
//           <h3 className="graph-title">Scores Breakdown</h3>
//           <div className="chart-container">
//           {/* <PieChart width={1000} height={400} data={complianceLevelData} /> */}
//           </div>
//         </>
//       );
//     }
//   };

//   return (
//     <>
//       <div className="navbar">
//         <Navbar />
//         <div className="dropdown-container">
//           <div className="dropdown">
//             <button className="dropdown-btn">
//               {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
//               {user?.username || "Admin"}
//             </button>
//             <div className="dropdown-content">
//               <Link className="dropdown-item" to="/OverallHomepage">
//                 Home Page
//               </Link>
//               <Link className="dropdown-item" to="/DashboardPage">
//                 Dashboard
//               </Link>
//               <button className="dropdown-item" onClick={handleLogout}>
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="header">
//         <div className="back-arrow" onClick={handleBackNavigation}>
//           {/* <FaArrowLeft /> */}
//         </div>
//         <h2 className="name">{companyName}</h2>
//       </div>
//       <div className="tabs">
//         <button
//           className={`overallscore-btn ${
//             activeTab === "overallScore" ? "active" : ""
//           }`}
//           onClick={() => setActiveTab("overallScore")}
//         >
//           Overall Score
//         </button>
//         <button
//           className={`graphs-btn ${activeTab === "graphs" ? "active" : ""}`}
//           onClick={() => setActiveTab("graphs")}
//         >
//           Graphs
//         </button>
//         <button
//     className="edit-summary-btn"
//     onClick={() => navigate(`/AdminCategories/company/:${companyName}`)}
//   >
//     Edit Summary
//   </button>
//       </div>
//       {renderContent()}
//     </>
//   );
// };

// export default AdminSummaryPage;

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import PieChart from "./Component/PieChart";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import "./css/AdminSummaryPage.css";
import { FaArrowLeft } from "react-icons/fa";

const AdminSummaryPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; role: string } | null>(
    null
  );
  const navigate = useNavigate();
  const { companyName } = useParams();
  const location = useLocation();
  const { companyId, reportId, name } = location.state || {};

  const [evaluationData, setEvaluationData] = useState<
    {
      category: string;
      exceptional: number;
      good: number;
      basic: number;
      needsImprovement: number;
      unsatisfactory: number;
      totalScore: string;
    }[]
  >([]);

  useEffect(() => {
    console.log(
      "AdminSummaryPage - Extracted Company:",
      companyName,
      "ID:",
      companyId,
      "Report ID:",
      reportId
    );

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
      setUser(parsedUser);
    } catch (error) {
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate, companyName, companyId, reportId]);

  useEffect(() => {
    const fetchEvaluationData = async () => {
      if (!companyId || !reportId) {
        console.error("❌ Missing companyId or reportId for fetching data.");
        return;
      }

      const token = sessionStorage.getItem("token");
      if (!token) {
        console.error("❌ No authentication token found.");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:8080/api/categories/details/${companyId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`❌ HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("✅ Fetched Evaluation Data:", data); // Log response

        if (!data || !Array.isArray(data)) {
          console.error("❌ Unexpected data format:", data);
          return;
        }

        // Convert API response to UI-friendly format
        const mappedData = data.map((item: any) => ({
          category: item.categoryName || "Unknown",
          exceptional: item.scores?.exceptional || 0,
          good: item.scores?.good || 0,
          basic: item.scores?.basic || 0,
          needsImprovement: item.scores?.needsImprovement || 0,
          unsatisfactory: item.scores?.unsatisfactory || 0,
          totalScore: `${item.totalScore || 0}/50`,
        }));

        console.log("✅ Mapped Evaluation Data:", mappedData);
        setEvaluationData(mappedData);
      } catch (error) {
        console.error("❌ Error fetching evaluation data:", error);
      }
    };

    fetchEvaluationData();
  }, [companyId, reportId]);

  const navigateToEditSummary = () => {
    if (!companyId || !reportId) {
      alert("Missing companyId or reportId. Cannot proceed.");
      return;
    }
    navigate(`/AdminCategories/company/${companyName}`, {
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
        <h2 className="name">{companyName}</h2>
      </div>

      <div className="tabs">
        <button className="overallscore-btn active">Overall Score</button>
        <button 
          className="graphs-btn"
          onClick={navigateToGraphs}
        >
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
                  ⚠️ No evaluation data available. Please submit a summary.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminSummaryPage;