import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/ImprovementDetailPage.css";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { categories, evaluations } from "./data/evaluationData"; // Import categories and evaluations

const ImprovementDetailPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // **Retrieve selected ruleId as a string**
  const selectedRuleId: string | null = location.state?.ruleId || null;

  // **Find all rules (assuming improvement actions are stored separately)**
  const allImprovementRules = categories.flatMap((category) =>
    (evaluations[category] || []).map((rule) => ({
      ...rule,
      category,
      id: String(rule.id), // Ensure id is treated as a string
    }))
  );

  // **State to store improvement actions separately**
  const [improvementActions, setImprovementActions] = useState<{
    [key: string]: string;
  }>(JSON.parse(localStorage.getItem("improvementActions") || "{}"));

  // **Find the selected rule if available**
  const selectedRule = allImprovementRules.find(
    (rule) => rule.id === selectedRuleId
  );

  const handleChange = (ruleId: string, value: string) => {
    setImprovementActions((prev) => ({
      ...prev,
      [ruleId]: value,
    }));
  };

  // **Save Improvement Actions in Local Storage**
  const handleSave = () => {
    localStorage.setItem(
      "improvementActions",
      JSON.stringify(improvementActions)
    );
    alert(`Improvement action saved for ${selectedRule?.id}`);
    navigate("/"); // Redirect back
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
            {allImprovementRules.map((rule) => (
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
                      value={improvementActions[rule.id] || ""}
                      onChange={(e) => handleChange(rule.id, e.target.value)}
                    />
                  ) : (
                    <p>
                      {improvementActions[rule.id] || "No improvement action"}
                    </p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {selectedRuleId && (
          <button className="button save-button" onClick={handleSave}>
            Save
          </button>
        )}
        <button className="button back-button" onClick={() => navigate("/")}>
          Back
        </button>
      </div>
    </>
  );
};

export default ImprovementDetailPage;
