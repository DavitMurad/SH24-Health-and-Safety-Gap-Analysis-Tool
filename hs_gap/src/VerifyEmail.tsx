import React from "react";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./css/VerifyEmail.css";
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';


const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const token = searchParams.get("token");

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setMessage("Invalid verification link.");
        setIsModalOpen(true);
        return;
      }

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/client/verify-email?token=${token}`,
          { method: "GET" }
        );

        if (response.ok) {
          setMessage(
            "Email verified successfully! We will review your application and get back to you soon."
          );
        } else {
          const errorText = await response.text();
          setMessage(
            `Verification failed: ${errorText || "Invalid or expired token."}`
          );
        }
      } catch (error) {
        setMessage("Something went wrong. Please try again later.");
      } finally {
        setIsModalOpen(true);
      }
    };

    verifyEmail();
  }, [token]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    navigate("/OverallHomepage");
  };

  return (
    <div className="background-container">
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Email Verification</h2>
            <p>{message}</p>
            <button className="close-button" onClick={handleCloseModal}>
              Go to Home Page
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifyEmail;
