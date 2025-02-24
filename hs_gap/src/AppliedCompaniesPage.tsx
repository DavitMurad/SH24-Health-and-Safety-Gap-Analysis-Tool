import React from "react";
import { useEffect, useState } from "react";
import "./css/OverallHomepage.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";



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
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();


  useEffect(() => {
    const fetchAppliedClients = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/client/applied");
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

 const handleApprove = async (clientId: number) => {
  const token = sessionStorage.getItem("token");
  
  if (!token) {
    console.error("No authentication token found");
    return;
  }

  try {
    const response = await fetch(`http://localhost:8080/api/client/approve/${clientId}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    // First check if there's content to parse
    const contentType = response.headers.get("content-type");
    let data;
    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      data = { message: "Operation completed" };
    }

    if (!response.ok) {
      throw new Error(data.error || "Failed to approve client");
    }

    setClients((prevClients) =>
      prevClients.map((client) =>
        client.id === clientId ? { ...client, approved: true } : client
      )
    );

    // Optionally show success message
    console.log("Success:", data.message);
  } catch (err) {
    console.error("Error approving client:", err);
    // Show error to user
    alert(err.message || "Failed to approve client");
  }
};
  

const handleReject = async (clientId: number) => {
  const token = sessionStorage.getItem("token");

  if (!token) {
    console.error("No authentication token found");
    return;
  }

  try {
    const response = await fetch(`http://localhost:8080/api/client/reject/${clientId}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) throw new Error("Failed to reject client");
    setClients((prevClients) =>
      prevClients.filter((client) => client.id !== clientId)
    );

    alert("Client rejected and removed successfully.");
  } catch (err) {
    console.error("Error rejecting client:", err);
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

    <><div className="navbar">
      <Navbar />
      <div className="dropdown" style={{ marginLeft: "auto" }}>
        <button className="dropdown-btn">
          <FaUserCircle size={20} className="user-icon-margin" />
          {user?.username || "Guest"}
        </button>
        <div className="dropdown-content">
          <Link className="dropdown-item" to="/profile">
          Profile
          </Link>
          <Link className="dropdown-item" to="/PastSummaries">
          Settings
          </Link>
          <button className="dropdown-item" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
    <div>
        <h2>Applied Companies - Pending Approval</h2>
        {clients.length === 0 ? (
          <p>No pending applications</p>
        ) : (
          clients.map((client) => (
            <div key={client.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
              <h3>{client.company.name}</h3>
              <p>Contact: {client.username} | {client.email} | {client.phoneNumber}</p>
              <p>Company Email: {client.company.companyEmail}</p>
              <p>Address: {client.company.address}</p>
              <p>Industry: {client.company.industry}</p>
              <p>Website: {client.company.website || "N/A"}</p>

              <button onClick={() => handleApprove(client.id)} disabled={client.approved}>
                {client.approved ? "Approved" : "Approve"}
              </button>
              <button onClick={() => handleReject(client.id)}>Reject</button>
            </div>
          ))
        )}
      </div></>
  );
};

export default AppliedCompaniesPage;
