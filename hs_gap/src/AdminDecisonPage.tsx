import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const AdminDecision: React.FC = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();

  const mockClients = [
    { id: 1, name: "Davit Muradyan", email: "davit@example.com", phone: "123-456-7890", status: "Pending" },
  ];

  const handleApprove = (clientId: number) => {
    console.log(`Client with ID ${clientId} approved.`);
    navigate("/admin/applied-companies");
  };

  const handleReject = (clientId: number) => {
    console.log(`Client with ID ${clientId} rejected.`);
    navigate("/admin/applied-companies");
  };

  return (
    <div>
      <h1>Client Application Details for Company ID: {companyId}</h1>
      {mockClients.map((client) => (
        <div key={client.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p>Name: {client.name}</p>
          <p>Email: {client.email}</p>
          <p>Phone: {client.phone}</p>
          <p>Status: {client.status}</p>
          <button onClick={() => handleApprove(client.id)}>Approve</button>
          <button onClick={() => handleReject(client.id)}>Reject</button>
        </div>
      ))}
    </div>
  );
};

export default AdminDecision;
