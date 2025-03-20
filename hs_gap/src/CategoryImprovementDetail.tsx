import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./css/CategoryImprovementDetail.css";
import "./css/Dropdown.css"; // Import shared dropdown styles
import Navbar from "./Component/Navbar";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

const CategoryImprovementDetail: React.FC = () => {
  const navigate = useNavigate();
  const { categoryName } = useParams();
  const location = useLocation();
  const { improvementActions } = location.state || {};

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">User</button>
            <div className="dropdown-content">
              <button className="dropdown-item" onClick={() => navigate("/DashboardPage")}>
                Dashboard
              </button>
              <button className="dropdown-item" onClick={() => navigate("/login")}>
                Logout
              </button>
            </div>
          </div>
        </div>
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