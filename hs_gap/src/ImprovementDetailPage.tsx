import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader";
import "./css/ImprovementDetailPage.css";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import { API_BASE_URL } from "./data/url";
 
const ImprovementDetailPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const navigate = useNavigate();
  const location = useLocation();
  const { categoryName } = useParams();
  const formattedCategoryName =
    categoryName?.replace(/-/g, " ") || "Unknown Category";
 
  // Loading and error states
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
 
  // Retrieve selected evaluation point ID
  const selectedPointId: string | null = location.state?.ruleId || null;
  const categoryId = location.state?.categoryId || null;
  const clientId = location.state?.clientId || null;
  const companyId = location.state?.companyId || null;
  const reportId = location.state?.reportId || null;
 
  // Single state for the existing improvement action text
  const [existingAction, setExistingAction] = useState<string>("");
  // State for the new action to be added
  const [newImprovementAction, setNewImprovementAction] = useState<string>("");
  const [fetchedCategory, setFetchedCategory] = useState<string>("");
  const [pointTitle, setPointTitle] = useState<string>("");
  const [pointDescription, setPointDescription] = useState<string>("");
 
  // Fetch user data
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);
 
  // Function to fetch point description
  const fetchPointDescription = async () => {
    if (!selectedPointId || !categoryId) {
      console.warn("⚠️ Missing required data for fetching point description");
      return;
    }
 
    const token = sessionStorage.getItem("token");
    if (!token) {
      console.warn("⚠️ No authentication token found");
      return;
    }
 
    try {
      // Fetch the point details to get the description
      const url = `${API_BASE_URL}/api/point/${selectedPointId}`;
      console.log(`📡 Fetching point details from: ${url}`);
      
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
 
      if (!response.ok) {
        throw new Error(`Failed to fetch point details: ${response.status}`);
      }
 
      const pointData = await response.json();
      console.log("✅ Retrieved point data:", pointData);
      
      // Update the point description if available
      if (pointData && pointData.title) {
        setPointDescription(pointData.title);
        // Also update the point title if not already set
        if (!pointTitle) {
          setPointTitle(pointData.title);
        }
      }
    } catch (error) {
      console.error("❌ Error fetching point description:", error);
      // If we can't fetch the description, try to use what we already have
      if (location.state?.pointTitle) {
        setPointDescription(location.state.pointTitle);
      }
    }
  };
 
  // Fetch improvement actions data
  useEffect(() => {
    const fetchImprovementActions = async () => {
      setLoading(true);
      setError(null);
      
      // First, try to fetch the point description
      await fetchPointDescription();
      
      const token = sessionStorage.getItem("token");
      if (!token || !companyId || !selectedPointId || !reportId) {
        console.warn(
          "⚠️ Missing required data for fetching improvement actions"
        );
        setError("Missing required data. Please go back and try again.");
        setLoading(false);
        return;
      }
 
      console.log("🔍 Fetching data with:", {
        companyId,
        pointId: selectedPointId,
        reportId,
      });
 
      const url = `${API_BASE_URL}/api/improvement/point/${companyId}/${selectedPointId}/${reportId}`;
      console.log(`📡 Fetching from URL: ${url}`);
 
      try {
        const response = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
 
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }
 
        const data = await response.json();
        console.log("✅ Retrieved data:", data);
 
        if (Array.isArray(data) && data.length > 0) {
          // Combine all action descriptions from the history
          const combinedActionDescription = data
            .map((item) => item.actionDescription || "")
            .filter((desc) => desc.trim() !== "")
            .join("\n\n");
 
          setExistingAction(combinedActionDescription);
 
          // Ensure Category always has a value
          const categoryName =
            data[0].category?.name ||
            location.state?.categoryName ||
            "Uncategorized";
          setFetchedCategory(categoryName);
 
          // Ensure Point Title always has a value
          const fetchedPointTitle =
            data[0].point?.title || location.state?.pointTitle;
          setPointTitle(fetchedPointTitle);
 
          console.log("✅ Category:", categoryName);
          console.log("✅ Point Title:", fetchedPointTitle);
        } else {
          console.log("⚠️ No existing improvement actions found");
 
          // If no data is found, still ensure defaults
          setExistingAction("");
          setFetchedCategory(location.state?.categoryName || "Uncategorized");
          setPointTitle(
            location.state?.pointTitle || `Gap Element ${selectedPointId}`
          );
        }
      } catch (error) {
        console.error("❌ Error fetching improvement actions:", error);
        setError("Failed to fetch improvement actions. Please try again.");
 
        // If an error occurs, set default values to avoid empty fields
        setFetchedCategory(location.state?.categoryName || "Uncategorized");
        setPointTitle(
          location.state?.pointTitle || `Gap Element ${selectedPointId}`
        );
      } finally {
        setLoading(false);
      }
    };
 
    fetchImprovementActions();
  }, [companyId, selectedPointId, reportId, location.state]);
 
  // Additional fallback for point title/description
  useEffect(() => {
    // If we already have a point title from state or previous API calls, use it
    if (location.state?.pointTitle || pointTitle) {
      return;
    }
    
    // If we don't have the point title but have the point ID, try to fetch it from the backend
    if (selectedPointId && categoryId) {
      const fetchPointData = async () => {
        const token = sessionStorage.getItem("token");
        if (!token) return;
        
        try {
          // Try to fetch from categories endpoint which should have all points
          const url = `${API_BASE_URL}/api/categories/${categoryId}`;
          console.log(`📡 Fetching category data to find point: ${url}`);
          
          const response = await fetch(url, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          });
          
          if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
          
          const categoryData = await response.json();
          
          // Find the point in the category's questions
          if (categoryData.questions && Array.isArray(categoryData.questions)) {
            const foundPoint = categoryData.questions.find(
              (q: any) => q.id.toString() === selectedPointId.toString()
            );
            
            if (foundPoint) {
              console.log("✅ Found point in category data:", foundPoint);
              setPointTitle(foundPoint.title);
              setPointDescription(foundPoint.title);
            }
          }
        } catch (error) {
          console.error("❌ Error fetching category point data:", error);
          // Set a placeholder as last resort
          setPointTitle(`Gap Element ${selectedPointId}`);
        }
      };
      
      fetchPointData();
    }
  }, [selectedPointId, categoryId, location.state, pointTitle]);
 
  // Handle Improvement Action Submission
  const handleSave = async () => {
    if (
      !companyId ||
      !selectedPointId ||
      !reportId ||
      !newImprovementAction.trim()
    ) {
      setError("Please enter an improvement action before saving.");
      return;
    }
 
    const token = sessionStorage.getItem("token");
    if (!token) {
      setError("No authentication token found. Please log in.");
      return;
    }
 
    // Show submitting state
    setSubmitting(true);
    setError(null);
 
    console.log("🔹 Submitting new action:", {
      companyId,
      categoryId,
      pointId: selectedPointId,
      reportId,
      actionDescription: newImprovementAction,
    });
 
    const formData = new FormData();
    formData.append("categoryId", categoryId);
    formData.append("companyId", companyId);
    formData.append("pointId", selectedPointId);
    formData.append("reportId", reportId);
    formData.append("actionDescription", newImprovementAction);
 
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/improvement/submit`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: formData,
        }
      );
 
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status} - ${errorText}`
        );
      }
 
      console.log("✅ Submission successful:", await response.text());
      alert("✅ Improvement Action submitted successfully!");
 
      // Update the UI to show combined action
      if (existingAction) {
        setExistingAction(existingAction + "\n\n" + newImprovementAction);
      } else {
        setExistingAction(newImprovementAction);
      }
 
      // Clear the input field
      setNewImprovementAction("");
 
      // Navigate back
      navigate(-1);
    } catch (error) {
      console.error("❌ Error submitting improvement action:", error);
      setError(`Failed to submit improvement action. ${error.message}`);
      setSubmitting(false);
    }
  };
 
  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };
 
  return (
    <>
      {/* Show loader when loading or submitting */}
      {(loading || submitting) && <Loader />}
 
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
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
 
      <div className="improvement-container">
        <h1>Improvement Actions</h1>
        
        {/* Error message display */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
 
        {/* Content area - only show when not loading */}
        {!loading && (
          <>
            <table className="improvement-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Gap Element Description</th>
                  <th>Improvement Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{fetchedCategory}</td>
                  <td>{pointDescription || pointTitle || (selectedPointId ? `Gap Element ${selectedPointId}` : "Unknown Element")}</td>
                  <td>
                    {/* Show existing improvement action */}
                    {existingAction && (
                      <div className="previous-actions">
                        <pre className="improvement-text">{existingAction}</pre>
                      </div>
                    )}
 
                    {/* Divider if there's existing content */}
                    {existingAction && <hr className="action-divider" />}
 
                    {/* Editable Text Area for New Entry */}
                    <textarea
                      className="improvement-textarea"
                      value={newImprovementAction}
                      onChange={(e) => setNewImprovementAction(e.target.value)}
                      wrap="soft"
                      rows={5}
                      cols={50}
                      placeholder="Enter a new improvement action to append to the existing one..."
                      disabled={submitting}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
 
            <div className="button-container">
              <button
                className="button save-button"
                onClick={handleSave}
                disabled={submitting}
              >
                {submitting ? "Saving..." : "Save"}
              </button>
              <button
                className="button back-btn"
                onClick={() => navigate(-1)}
                disabled={submitting}
              >
                Back
              </button>
            </div>
          </>
        )}
      </div>
 
      <style>
        {`
          .previous-actions {
            background-color: #f9f9f9;
            padding: 10px;
            border-radius: 4px;
            margin-bottom: 10px;
          }
          
          .improvement-text {
            white-space: pre-wrap;
            margin: 0;
            font-family: inherit;
            font-size: inherit;
          }
          
          .action-divider {
            border-top: 1px dashed #ccc;
            margin: 10px 0;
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
          
          button:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }
        `}
      </style>
    </>
  );
};
 
export default ImprovementDetailPage;