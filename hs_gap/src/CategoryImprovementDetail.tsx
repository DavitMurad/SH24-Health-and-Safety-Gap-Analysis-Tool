// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";
// import "./css/CategoryImprovementDetail.css";
// // import { FaUserCircle } from "react-icons/fa";
// import Navbar from "./Component/Navbar";

// const CategoryImprovementDetail: React.FC = () => {
//   const [user, setUser] = useState<{ username: string; email: string } | null>(
//     () => {
//       const storedUser = sessionStorage.getItem("user");
//       return storedUser ? JSON.parse(storedUser) : null;
//     }
//   );
//   const navigate = useNavigate();

//   useEffect(() => {
//     console.log("Checking User Authentication...");
//     const storedUser = sessionStorage.getItem("user");

//     if (!storedUser) {
//       console.warn("No user found. Redirecting to login...");
//       navigate("/login");
//       return;
//     }

//     try {
//       const parsedUser = JSON.parse(storedUser);
//       console.log("User Found:", parsedUser);

//       if (parsedUser.role !== "ADMIN" && parsedUser.role !== "CLIENT") {
//         navigate("/login");
//       }
//       setUser(parsedUser);
//     } catch (error) {
//       console.error("Error parsing user data:", error);
//       sessionStorage.clear();
//       navigate("/login");
//     }
//   }, []);
//   const handleLogout = () => {
//     sessionStorage.removeItem("user");
//     sessionStorage.removeItem("token");
//     navigate("/login");
//   };

//   const mockImprovementActions = [
//     {
//       ruleID: "1.1",
//       category: "H&S Policy",
//       title:
//         "The organisation has a valid written health and safety policy in place, signed within 12 months, and distributed to all employees.",
//       improvementAction: "Implement an annual review process for H&S policies.",
//     },
//     {
//       ruleID: "1.2",
//       category: "H&S Policy",
//       title:
//         "The organisation understands its responsibilities for H&S towards employees, customers, visitors and members of the public.",
//       improvementAction:
//         "Conduct mandatory training sessions on policy updates.",
//     },
//     {
//       ruleID: "2.1",
//       category: "H&S Management",
//       title:
//         "The organisation has identified competent persons responsible for health and safety advisory roles (including consultants)",
//       improvementAction: "Introduce quarterly safety audits in the workplace.",
//     },
//     {
//       ruleID: "2.2",
//       category: "H&S Management",
//       title:
//         "The organisational responsibilities for all aspects of health and safety have been defined and allocated to our managers, supervisors, and team leaders, this is set out in a written document/accountability chart.",
//       improvementAction: "Implement a digital tracking system for incidents.",
//     },
//   ];

//   const { categoryName } = useParams(); // Get category name from URL
//   const formattedCategoryName = categoryName
//     ? categoryName.replace(/-/g, " ")
//     : "";

//   // State to store improvement actions
//   const [actions, setActions] = useState<
//     { ruleID: string; title: string; improvementAction: string }[]
//   >([]);

//   useEffect(() => {
//     // Filter actions by category
//     const filteredActions = mockImprovementActions.filter(
//       (action) => action.category === formattedCategoryName
//     );
//     setActions(filteredActions);
//   }, [formattedCategoryName]);

//   return (
//     <>
//       <div className="navbar">
//         <Navbar />
//         <div className="dropdown-container">
//           <div className="dropdown">
//             <button className="dropdown-btn">
//               {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
//               {user?.username || "Guest"}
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
//       <div className="category-improvement-container">
//         <h1>Improvement Actions for {formattedCategoryName}</h1>
//         <table className="improvement-detail-table">
//           <thead>
//             <tr>
//               <th>Element Number</th>
//               <th>Gap Element Description</th>
//               <th>Improvement Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {actions.length > 0 ? (
//               actions.map((action) => (
//                 <tr key={action.ruleID}>
//                   <td>{action.ruleID}</td>
//                   <td>{action.title}</td>
//                   <td>{action.improvementAction}</td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={3} style={{ textAlign: "center" }}>
//                   No improvement actions found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//         <button
//           className="button bck-btn"
//           onClick={() => navigate("/ClientSummaryPage")}
//         >
//           Back
//         </button>
//       </div>
//     </>
//   );
// };

// export default CategoryImprovementDetail;
import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./css/CategoryImprovementDetail.css";
import Navbar from "./Component/Navbar";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

const CategoryImprovementDetail: React.FC = () => {
  const navigate = useNavigate();
  const { categoryName } = useParams();
  const location = useLocation();
  const { improvementActions } = location.state || {}; // ✅ Get passed improvement actions

  return (
    <>
      <div className="navbar">
        <Navbar />
      </div>
      <div className="category-improvement-container">
        <h1>Improvement Actions for {decodeURIComponent(categoryName || "")}</h1>
        <table className="improvement-detail-table">
          <thead>
            <tr>
              <th>Element Number</th>
              <th>Gap Element Description</th> {/* ✅ Now correctly mapped */}
              <th>Improvement Action</th>
            </tr>
          </thead>
          <tbody>
            {improvementActions?.length > 0 ? (
              improvementActions.map((action: any, index: number) => (
                <tr key={index}>
                  <td>{action.pointId ? action.pointId : "N/A"}</td> {/* ✅ Shows Point ID */}
                  <td>{action.pointTitle && action.pointTitle.trim() !== "" ? action.pointTitle : "No Description Available"}</td> {/* ✅ Ensures Point Title is not blank */}
                  <td>{action.description ? action.description : "No Action Provided"}</td> {/* ✅ Ensures Improvement Action is shown */}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} style={{ textAlign: "center" }}>
                  No improvement actions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <button className="button bck-btn" onClick={() => navigate("/ClientSummaryPage")}>
          Back
        </button>
      </div>
    </>
  );
};
export default CategoryImprovementDetail