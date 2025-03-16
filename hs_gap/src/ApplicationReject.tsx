import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Component/Navbar";
// import { FaUserCircle } from "react-icons/fa";
import "./css/ApplicationReject.css";

// Define the Client interface with an optional rejectedAt field for the 30-day grace period
interface Client {
  id: number;
  username: string;
  email: string;
  phoneNumber: string;
  approved: boolean;
  rejectedAt?: string; // Timestamp when the client was rejected
  company: {
    name: string;
    address: string;
    companyEmail: string;
    website: string;
    industry: string;
  };
}

const ApplicationReject: React.FC = () => {
  // State for user profile from sessionStorage
  const [user, setUser] = useState<{ username: string; role: string } | null>(
    null
  );
  // State for storing rejected clients
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  // State for popup modal
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const navigate = useNavigate();

  // Retrieve user data from sessionStorage on component mount
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/login", { replace: true });
      return;
    }
    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Fetch rejected clients using the token in the Authorization header
  useEffect(() => {
    const fetchRejectedClients = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
          "https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/rejected",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) throw new Error("Failed to fetch rejected clients");
        const data = await response.json();
        setClients(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchRejectedClients();
  }, []);

  // Function to close the popup modal
  const closePopup = () => {
    setShowPopup(false);
  };

  // Reinstate a rejected client by sending a POST to the reinstate endpoint
  const handleReinstate = async (clientId: number) => {
    console.log("DEBUG: Reinstating client ID:", clientId);

    const token = sessionStorage.getItem("token");
    if (!token) {
      console.error("No authentication token found");
      return;
    }
    try {
      const response = await fetch(
        `https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/reinstate/${clientId}`,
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
      if (!response.ok) {
        throw new Error(data.error || "Failed to reinstate client");
      }
      // Remove the reinstated client from the rejected list
      setClients((prevClients) => prevClients.filter((c) => c.id !== clientId));
      setPopupMessage("Client successfully reinstated.");
      setShowPopup(true);
    } catch (err) {
      console.error("Error reinstating client:", err);
      alert(err.message || "Failed to reinstate client");
    }
  };

  // Permanently reject a client by sending a DELETE request
  const handlePermanentReject = async (clientId: number) => {
    const confirmReject = window.confirm(
      "Are you sure you want to permanently reject this client? This action cannot be undone."
    );
    if (!confirmReject) return;

    const token = sessionStorage.getItem("token");
    if (!token) {
      console.error("No authentication token found");
      return;
    }
    try {
      const response = await fetch(
        ` https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/permanent-reject/${clientId}`,
        {
          method: "DELETE",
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
      if (!response.ok) {
        throw new Error(data.error || "Failed to permanently reject client");
      }
      // Remove the permanently rejected client from the list
      setClients((prevClients) => prevClients.filter((c) => c.id !== clientId));
      setPopupMessage("Client permanently rejected.");
      setShowPopup(true);
    } catch (err) {
      console.error("Error permanently rejecting client:", err);
      alert(err.message || "Failed to permanently reject client");
    }
  };

  // Compute days remaining until deletion (30-day grace period)
  const computeDaysRemaining = (rejectedAt?: string) => {
    if (!rejectedAt) return "-";
    const now = new Date();
    const rejectedDate = new Date(rejectedAt);
    const diffDays = Math.floor(
      (now.getTime() - rejectedDate.getTime()) / (1000 * 3600 * 24)
    );
    const daysRemaining = 30 - diffDays;
    return daysRemaining > 0 ? daysRemaining : 0;
  };

  // Logout function
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  if (loading) return <p>Loading rejected applications...</p>;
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
      <div className="back-button-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      {/* Page Title & Rejected Applications List */}
      <div className="application-reject-container">
        <h2>Rejected Applications</h2>
        {clients.length === 0 ? (
          <p>No rejected applications</p>
        ) : (
          clients.map((client) => (
            <div key={client.id} className="client-card">
              <h3>{client.company.name}</h3>
              <p>
                Contact: {client.username} | {client.email} |{" "}
                {client.phoneNumber}
              </p>
              <p>Company Email: {client.company.companyEmail}</p>
              <p>Address: {client.company.address}</p>
              <p>Industry: {client.company.industry}</p>
              <p>Website: {client.company.website || "N/A"}</p>
              <p>
                Days Remaining:{" "}
                <span className="days-remaining">
                  {computeDaysRemaining(client.rejectedAt)}
                </span>
              </p>
              <div className="action-buttons">
                <button
                  className="reinstate-btn"
                  onClick={() => handleReinstate(client.id)}
                >
                  Reinstate
                </button>
                <button
                  className="permanent-reject-btn"
                  onClick={() => handlePermanentReject(client.id)}
                >
                  Permanent Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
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

export default ApplicationReject;
