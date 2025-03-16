import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/ImprovementDetailPage.css";
// import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";

const ImprovementDetailPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; email: string } | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { categoryName } = useParams();
  const formattedCategoryName = categoryName?.replace(/-/g, " ") || "Unknown Category"; 

  // Retrieve selected evaluation point ID
  const selectedPointId: string | null = location.state?.ruleId || null;
  const categoryId = location.state?.categoryId || null;
  const clientId = location.state?.clientId || null;
  const companyId = location.state?.companyId || null; // ✅ ADD THIS!

  // States for improvement actions
  const [improvementActions, setImprovementActions] = useState<{ id: number; action: string }[]>([]);
  const [newImprovementAction, setNewImprovementAction] = useState<string>("");
  const [fetchedCategory, setFetchedCategory] = useState<string>("");


  // Fetch user data
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  // Fetch existing improvement actions and category name
  useEffect(() => {
    const fetchImprovementActions = async () => {
      const token = sessionStorage.getItem("token");
      if (!token || !companyId || !selectedPointId) {  // ✅ Ensure companyId is present
        console.warn("⚠️ Missing required data for fetching improvement actions");
        return;
      }

      console.log("🔍 Extracted State Data:");
      console.log("   - Company ID:", location.state?.companyId);
      console.log("   - Client ID:", location.state?.clientId);
      console.log("   - Category ID:", location.state?.categoryId);
      console.log("   - Point ID:", location.state?.ruleId);



      const url = ` https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/improvement/point/${companyId}/${selectedPointId}`;
      console.log(`📡 Fetching improvement actions from: ${url}`);

      try {
        const response = await fetch(url, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        });

        if (!response.ok) {
          if (response.status === 403) {
            console.error("❌ 403 Forbidden: Ensure user is an ADMIN and backend allows access.");
            throw new Error("Access forbidden. Please check your permissions or try logging in again.");
          }
          throw new Error(`Failed to fetch improvement actions: ${response.status}`);
        }

        const data = await response.json();
        console.log("✅ Previously submitted improvement actions:", data);

        if (Array.isArray(data) && data.length > 0) {
          setImprovementActions(data.map((item: any) => ({
            id: item.id,
            action: item.actionDescription,
          })));
          setFetchedCategory(data[0].categoryName || formattedCategoryName);
        } else {
          console.warn("⚠️ No previous improvement actions found.");
        }
      } catch (error) {
        console.error("❌ Error fetching improvement actions:", error.message);
      }
    };

    fetchImprovementActions();
  }, [companyId, selectedPointId]);

  // Handle Improvement Action Submission
  const handleSave = async () => {
    if (!companyId || !selectedPointId || !newImprovementAction.trim()) {  // ✅ Ensure companyId is passed!
        alert("❌ Please enter an improvement action before saving.");
        return;
    }
  
    const token = sessionStorage.getItem("token");
    if (!token) {
        alert("❌ No authentication token found. Please log in.");
        return;
    }
  
    console.log("🔹 Submitting Improvement Action with:", {
        clientId, categoryId, companyId, selectedPointId, newImprovementAction
    });
  
    const formData = new FormData();
    // formData.append("clientId", clientId);
    formData.append("categoryId", categoryId);
    formData.append("companyId", companyId);  // ✅ Add Company ID
    formData.append("pointId", selectedPointId);
    formData.append("actionDescription", newImprovementAction);
  
    try {
        const response = await fetch(" https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/improvement/submit", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`,  "Accept": "application/json" }, 
            body: formData,
        });
  
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
      }
  
      console.log("✅ Improvement Action submission result:", await response.text());
      alert("✅ Improvement Action submitted successfully!");
      setNewImprovementAction(""); // Clear input field
      navigate(-1);
    } catch (error) {
      console.error("❌ Error submitting improvement action:", error);
      alert(`Failed to submit improvement action. ${error.message}`);
    }
  };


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
              <Link className="dropdown-item" to="/OverallHomepage">Home Page</Link>
              <Link className="dropdown-item" to="/DashboardPage">Dashboard</Link>
              <button className="dropdown-item" onClick={() => {
                sessionStorage.removeItem("user");
                navigate("/login");
              }}>Logout</button>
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
            <tr>
              <td>{fetchedCategory || formattedCategoryName}</td>
              <td>{selectedPointId ? `Evaluation Point ${selectedPointId}` : "Unknown"}</td>
              <td>{selectedPointId}</td>
              <td>
                {/* Show previously submitted improvement actions */}
                <div className="previous-actions">
                  {improvementActions.length > 0 ? (
                    improvementActions.map((entry, index) => (
                      <div key={index} className="improvement-text">
                        {entry.action}
                      </div>
                    ))
                  ) : (
                    <div className="improvement-text">No previous actions recorded</div>
                  )}
                </div>

                {/* Editable Text Area for New Entry */}
                <textarea
                  className="improvement-textarea"
                  value={newImprovementAction}
                  onChange={(e) => setNewImprovementAction(e.target.value)}
                  wrap="soft"
                  rows={5}
                  cols={50}
                  placeholder="Enter a new improvement action..."
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className="button-container">
          <button className="button save-button" onClick={handleSave}>Save</button>
          <button className="button back-btn" onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    </>
  );
};

export default ImprovementDetailPage;
