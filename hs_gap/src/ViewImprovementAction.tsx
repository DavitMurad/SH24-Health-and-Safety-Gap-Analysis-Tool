import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; // Import the Loader component

interface ImprovementAction {
  id: number;
  category: any;
  point: any;
  actionDescription: string;
  elementNumber: string | null;
  gapElementDescription: string | null;
}

const ViewImprovementAction: React.FC = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<{
    username: string;
    companyId: number;
  } | null>(null);
  const [improvementActions, setImprovementActions] = useState<
    ImprovementAction[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Extract the evaluation point ID from params
  const evaluationPointId = useParams().id;

  // Extract reportId from location state or set a default value
  const reportId = location.state?.reportId || null;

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
      setLoading(true); // Set loading state at the beginning of fetch
      try {
        if (!user.companyId || !evaluationPointId || !reportId) {
          console.error("❌ Missing required data:", {
            companyId: user.companyId,
            evaluationPointId,
            reportId,
          });
          throw new Error(
            "Missing Company ID, Evaluation Point ID, or Report ID"
          );
        }

        console.log("📡 Fetching Improvement Actions for:", {
          companyId: user.companyId,
          pointId: evaluationPointId,
          reportId: reportId,
        });

        const token = sessionStorage.getItem("token");
        const url = `http://localhost:8080/api/improvement/point/${user.companyId}/${evaluationPointId}/${reportId}`;

        console.log(`📡 Fetching from URL: ${url}`);

        const response = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        // ✅ Map backend data - we should only display one action per point
        // If multiple actions exist for the same point, they should be combined in the backend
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
  }, [user, evaluationPointId, reportId]);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token"); // Make sure to remove token as well
    navigate("/login");
  };

  return (
    <>
      {/* Show loader when data is loading */}
      {loading && <Loader />}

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
                    <pre className="action-content">
                      {action.actionDescription}
                    </pre>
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

        {/* Content only rendered when not loading and no errors */}
        {!loading && !error && (
          <>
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
                        {action.gapElementDescription ||
                          "No description available"}
                      </td>
                      <td className="action-cell">
                        <pre className="action-content">
                          {action.actionDescription}
                        </pre>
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
          </>
        )}
      </div>

      {/* Styling for the component */}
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
          
          .action-content {
            width: 100%;
            min-height: 40px;
            padding: 8px;
            margin: 0;
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: inherit;
            font-size: inherit;
            background: transparent;
            border: none;
            overflow: auto;
          }
          
          .error-message {
            background-color: #ffebee;
            border: 1px solid #f44336;
            color: #d32f2f;
            padding: 15px;
            border-radius: 4px;
            margin: 20px 0;
            text-align: center;
          }
          
          .button-container {
            display: flex;
            justify-content: center;
            margin: 20px 0;
          }
          
          .back-btn {
            padding: 8px 20px;
            background-color: #ffebee;
            border: 1px solid #ddd;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
            transition: background-color 0.3s;
          }
          
          .back-btn:hover {
            background-color: #e0e0e0;
          }
        `}
      </style>
    </>
  );
};

export default ViewImprovementAction;
