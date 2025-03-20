import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import "./css/ImprovementDetailPage.css";

interface ImprovementAction {
  id: number;
  category: any;
  point: any;
  actionDescription: string;
  elementNumber: string | null;
  gapElementDescription: string | null;
}

const ViewImprovementAction: React.FC = () => {
  const { categoryName, id: evaluationPointId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<{
    username: string;
    companyId: number;
  } | null>(null);
  const [improvementActions, setImprovementActions] = useState<
    ImprovementAction[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get stored user session on mount
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  // Fetch Improvement Actions
  useEffect(() => {
    if (!user) return;

    const fetchImprovementActions = async () => {
      try {
        if (!user.companyId || !evaluationPointId) {
          throw new Error("Missing Company ID or Evaluation Point ID");
        }

        console.log(
          "📡 Fetching Improvement Actions for:",
          user.companyId,
          evaluationPointId
        );

        const token = sessionStorage.getItem("token");
        const response = await fetch(
          `http://localhost:8080/api/improvement/point/${user.companyId}/${evaluationPointId}`,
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

        const data = await response.json();

        // ✅ Map backend data properly
        const mappedData = data.map((item: any) => ({
          id: item.id,
          category: item.category,
          point: item.point,
          actionDescription:
            item.actionDescription || "No improvement action recorded",
          elementNumber: item.point?.pointNum || "N/A",
          gapElementDescription:
            item.point?.title || "No description available",
        }));

        setImprovementActions(mappedData);
        console.log("✅ Retrieved Improvement Actions:", mappedData);
        setLoading(false);
      } catch (error: any) {
        console.error("❌ Error fetching improvement actions:", error.message);
        setError(error.message || "Failed to fetch improvement actions.");
        setLoading(false);
      }
    };

    fetchImprovementActions();
  }, [user, evaluationPointId]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">{user?.username || "User"}</button>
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
        <h1>Improvement Actions - {categoryName?.replace(/-/g, " ")}</h1>
        <table className="improvement-table">
          <thead>
            <tr>
              <th>Element Number</th>
              <th>Gap Element Description</th>
              <th>Improvement Action</th>
            </tr>
          </thead>
          <tbody>
            {improvementActions.length > 0 ? (
              improvementActions.map((action) => (
                <tr key={action.id}>
                  <td>{action.elementNumber || "N/A"}</td>
                  <td>
                    {action.gapElementDescription || "No description available"}
                  </td>
                  <td className="action-cell">
                    <textarea
                      className="action-textarea"
                      value={action.actionDescription}
                      readOnly
                    />
                  </td>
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

        <div className="button-container">
          <button className="button back-btn" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>

      {/* Add these styles to your component or CSS file */}
      <style>
        {`
          .improvement-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          
          .improvement-table th, 
          .improvement-table td {
            border: 1px solid #ddd;
            padding: 8px;
            vertical-align: top;
          }
          
          .improvement-table th {
            background-color: #f2f2f2;
            text-align: left;
          }
          
          .action-cell {
            padding: 0 !important;
          }
          
          .action-textarea {
            width: 100%;
            min-height: 40px;
            border: none;
            padding: 8px;
            resize: none;
            background: transparent;
            font-family: inherit;
            font-size: inherit;
            overflow: hidden;
          }
          
          .action-textarea:focus {
            outline: none;
            background-color: #f9f9f9;
          }
        `}
      </style>
    </>
  );
};

export default ViewImprovementAction;
