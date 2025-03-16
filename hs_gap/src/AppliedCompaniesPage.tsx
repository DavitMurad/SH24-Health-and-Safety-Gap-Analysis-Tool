import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Component/Navbar";
// import { FaUserCircle } from "react-icons/fa";
import "./css/AppliedCompanies.css";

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
  const [error, setError] = useState<string>("");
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
      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
          "https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/applied",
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

    const token = sessionStorage.getItem("token");
    if (!token) return;
    try {
      const response = await fetch(
        `https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/approve/${clientId}`,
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
      alert((err as Error).message || "Failed to approve client");
    }
  };

  // Reject a client
  const handleReject = async (clientId: number) => {
    const token = sessionStorage.getItem("token");
    if (!token) return;
    try {
      const response = await fetch(
        `https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/reject/${clientId}`,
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
      alert("Failed to reject client.");
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  if (loading) return <p>Loading applied companies...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown" style={{ marginLeft: "auto" }}>
          <button className="dropdown-btn">
            {/* <FaUserCircle size={20} className="user-icon-margin" /> */}
            {user?.username || "Guest"}
          </button>
          <div className="dropdown-content">
            <Link className="dropdown-item" to="/profile">
              Profile
            </Link>
            <Link className="dropdown-item" to="/PastSummaries">
              Past Summaries
            </Link>
            <button className="dropdown-item" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="back-button-container" style={{ padding: "10px 70px" }}>
        <button className="back-btn" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      {/* Page Title & Actions */}
      <div className="applied-companies-container">
        <h2>Applied Companies - Pending Approval</h2>
        <div className="action-buttons">
          <Link
            className="btn rejected-applications-btn"
            to="/admin/rejected-applications"
          >
            Rejected Applications
          </Link>
        </div>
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
                disabled={client.approved}
              >
                {client.approved ? "Approved" : "Approve"}
              </button>
              <button onClick={() => handleReject(client.id)}>Reject</button>
            </div>
          ))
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
    </>
  );
};

export default AppliedCompaniesPage;
