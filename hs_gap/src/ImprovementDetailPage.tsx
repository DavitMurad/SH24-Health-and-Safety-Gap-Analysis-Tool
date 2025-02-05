import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/ImprovementDetailPage.css";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";

const ImprovementDetailPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const navigate = useNavigate();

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

  const initialRulesData = [
    {
      id: "1.1",
      description: "H&S Policy 1.1",
      needsImprovement: true,
      improvementDetails: "Short comment on details.",
      improvementAction: "",
    },
    {
      id: "1.3",
      description: "H&S Policy 1.3",
      needsImprovement: true,
      improvementDetails: "Short comment on details.",
      improvementAction: "",
    },
    {
      id: "1.4",
      description: "H&S Policy 1.4",
      needsImprovement: true,
      improvementDetails: "Long comment on details.",
      improvementAction: "",
    },
  ];

  const { categoryId, ruleId } = useParams();

  // Find the category and rule (simulating fetching from a backend)
  const category = categories.find((cat) => cat.id === parseInt(categoryId));
  const rule = category?.rules.find((r) => r.id === ruleId);

  // Local state for improvement action
  const [improvementAction, setImprovementAction] = useState("");

  // Load existing action if available
  useEffect(() => {
    if (rule) {
      setImprovementAction(rule.improvementAction || "");
    }
  }, [rule]);

  // Function to save changes
  const handleSave = () => {
    console.log(`Saving Improvement Action for ${rule.id}:`, improvementAction);
    alert(`Improvement action saved for ${rule.id}`);
    navigate("/"); // Redirect back to Admin Category Page
  };

  // If no rule is found, display error message
  if (!rule) {
    return <h2>Rule not found. Please go back and try again.</h2>;
  }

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
        <h1>Improvement Action</h1>
        <table className="improvement-table">
          <thead>
            <tr>
              <th>Gap Element Description</th>
              <th>Element Number</th>
              <th>Improvement Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{rule.description}</td>
              <td>{rule.id}</td>
              <td>
                <textarea
                  className="improvement-textarea"
                  value={improvementAction}
                  onChange={(e) => setImprovementAction(e.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>
        <button className="button save-button" onClick={handleSave}>
          Save
        </button>
        <button className="button back-button" onClick={() => navigate("/")}>
          Back
        </button>
      </div>
    </>
  );
};

export default ImprovementDetailPage;
