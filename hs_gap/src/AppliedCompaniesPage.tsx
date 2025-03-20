import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; // Import the Loader component
// import { FaUserCircle } from "react-icons/fa";
import "./css/AppliedCompanies.css";
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';
import "./css/Dropdown.css"; // Import the updated dropdown styles

// Define the Client interface
interface Client {
  id: number;
  username: string;
  email: string;
  phoneNumber: string;
  approved: boolean;
  hasSummary: boolean;
  company: {
    name: string;
    address: string;
    companyEmail: string;
    website: string;
    industry: string;
  };
}

const AppliedCompaniesPage: React.FC = () => {
  const [user, setUser] = useState<{ username: string; role: string } | null>(
    null
  );
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false); // For approve/reject actions
  const [error, setError] = useState<string | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const navigate = useNavigate();

  // Retrieve user data
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/login", { replace: true });
      return;
    }
    try {
      setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Fetch applied clients (will exclude rejected ones based on backend filtering)
  useEffect(() => {
    const fetchAppliedClients = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
          buildApiUrl(API_ENDPOINTS.CLIENTAPPLIED),
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) throw new Error("Failed to fetch applied clients");
        const data = await response.json();
        setClients(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    fetchAppliedClients();
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  // Approve a client
  const handleApprove = async (clientId: number) => {
    console.log("DEBUG: Approving client ID:", clientId);
    setActionLoading(true);

    const token = sessionStorage.getItem("token");
    if (!token) {
      setActionLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/client/approve/${clientId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        data = { message: "Operation completed" };
      }
      if (!response.ok)
        throw new Error(data.error || "Failed to approve client");
      
      setClients((prev) =>
        prev.map((client) =>
          client.id === clientId ? { ...client, approved: true } : client
        )
      );
      setPopupMessage("Client approved successfully.");
      setShowPopup(true);
    } catch (err) {
      setError((err as Error).message || "Failed to approve client");
    } finally {
      setActionLoading(false);
    }
  };

  // Reject a client
  const handleReject = async (clientId: number) => {
    setActionLoading(true);
    
    const token = sessionStorage.getItem("token");
    if (!token) {
      setActionLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/client/reject/${clientId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) throw new Error("Failed to reject client");
      
      setClients((prev) => prev.filter((client) => client.id !== clientId));
      setPopupMessage("Client rejected and removed successfully.");
      setShowPopup(true);
    } catch (err) {
      setError("Failed to reject client.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Show loader when data is loading or action is being performed */}
      {(loading || actionLoading) && <Loader />}

      {/* Navbar with updated dropdown */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {user?.username || "Guest"}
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

      {/* Back Button */}
      <div className="back-button-container" style={{ padding: "10px 70px" }}>
        <button className="back-btn" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      {/* Error message */}
      {error && !loading && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {/* Page Title & Actions */}
      <div className="applied-companies-container">
        <h2>Applied Companies - Pending Approval</h2>
        <div className="action-buttons">
          <Link
            className="btn rejected-applications-btn"
            to="/admin/rejected-applications"
            style={{ pointerEvents: (loading || actionLoading) ? "none" : "auto" }}
          >
            Rejected Applications
          </Link>
        </div>
        
        {/* Content area - only show when not loading */}
        {!loading && !error && (
          <>
            {clients.length === 0 ? (
              <p>No pending applications</p>
            ) : (
              clients.map((client) => (
                <div key={client.id} className="company-card">
                  <h3>{client.company.name}</h3>
                  <p>
                    Contact: {client.username} | {client.email} |{" "}
                    {client.phoneNumber}
                  </p>
                  <p>Company Email: {client.company.companyEmail}</p>
                  <p>Address: {client.company.address}</p>
                  <p>Industry: {client.company.industry}</p>
                  <p>Website: {client.company.website || "N/A"}</p>
                  <button
                    onClick={() => handleApprove(client.id)}
                    disabled={client.approved || actionLoading}
                    className={client.approved ? "approved-button" : "approve-button"}
                  >
                    {client.approved ? "Approved" : "Approve"}
                  </button>
                  <button 
                    onClick={() => handleReject(client.id)}
                    disabled={actionLoading}
                    className="reject-button"
                  >
                    Reject
                  </button>
                </div>
              ))
            )}
          </>
        )}
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content" data-testid="popup-overlay">
            <h3>{popupMessage}</h3>
            <button className="close-popup" onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Add CSS for error message and buttons */}
      <style>
        {`
          .error-message {
            background-color: #ffebee;
            border: 1px solid #f44336;
            color: #d32f2f;
            padding: 15px;
            border-radius: 4px;
            margin: 20px;
            text-align: center;
          }
          
          .approved-button {
            background-color: #4caf50;
            color: white;
            opacity: 0.7;
            cursor: not-allowed;
          }
          
          .approve-button {
            background-color: #2196f3;
            color: white;
          }
          
          .reject-button {
            background-color: #f44336;
            color: white;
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

export default AppliedCompaniesPage;