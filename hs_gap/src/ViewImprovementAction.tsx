import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/ImprovementDetailPage.css";
// import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import { categories, evaluations } from "./data/evaluationData";

const ViewImprovementAction: React.FC = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const navigate = useNavigate();
  const location = useLocation();
  const { categoryName, id } = useParams(); // Access both categoryName and id
  const formattedCategoryName = categoryName?.replace(/-/g, " "); // Convert back to spaces
  const [improvementActions, setImprovementActions] = useState<{ id: number; action: string }[]>([]);
  const [newImprovementAction, setNewImprovementAction] = useState<string>("");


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

  // Retrieve selected ruleId
  const selectedRuleId: string | null = id || null; // Use the 'id' from the route params

  // Retrieve Improvement Actions from Session Storage
  const storedActions: { [key: string]: string } = JSON.parse(
    sessionStorage.getItem("improvementActions") || "{}"
  );

  // Filter only rules that already have improvement actions
  const allImprovementRules = categories.flatMap((category) =>
    (evaluations[category] || [])
      .filter((rule) => storedActions[rule.id] || rule.id === selectedRuleId) // ✅ Show selected rule even if no action exists
      .map((rule) => ({
        ...rule,
        category,
        id: String(rule.id),
      }))
  );

  // Find the selected rule if available
  const selectedRule = allImprovementRules.find(
    (rule) => rule.id === selectedRuleId
  );

  // Ensure selected rule can be edited, even if no action exists
  const selectedImprovementAction = storedActions[selectedRuleId || ""] || "";

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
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
      <div className="improvement-container">
        <h1>Improvement Actions</h1>
        <table className="improvement-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Gap Element Description</th>
              <th>Element Number</th>
              <th>Improvement Action</th>
            </tr>
          </thead>
          <tbody>
            {allImprovementRules.length > 0 ? (
              allImprovementRules.map((rule) => (
                <tr
                  key={rule.id}
                  className={rule.id === selectedRuleId ? "editable-row" : ""}
                >
                  <td>{rule.category}</td>
                  <td>{rule.title}</td>
                  <td>{rule.id}</td>
                  <td>
                    {rule.id === selectedRuleId ? (
                      <textarea
                        className="improvement-textarea"
                        value={selectedImprovementAction}
                        readOnly
                        wrap="soft" // Ensures text wraps properly without breaking words
                        rows={5} // Increases height
                        cols={50} // Increases width
                      />
                    ) : (
                      <div className="improvement-text">
                        {storedActions[rule.id] || "No action recorded"}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  No improvement actions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="button-container">
          <button className="button back-btn" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    </>
  );
};

export default ViewImprovementAction;
