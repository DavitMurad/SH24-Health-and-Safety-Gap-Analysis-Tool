import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { Link } from "react-router-dom";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!token) {
      setErrorMessage("Invalid or expired reset link.");
    }
  }, [token]);

  const isValidPassword = (password: string) => {
    return /^(?=.*[a-zA-Z])(?=.*\d).{6,}$/.test(password);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");

    if (!token) {
      setErrorMessage("Invalid or expired reset link.");
      return;
    }

    if (!password || !confirmPassword) {
      setErrorMessage("Please fill in both password fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (!isValidPassword(password)) {
      setErrorMessage(
        "Password must be at least 6 characters, with letters and numbers."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(buildApiUrl(API_ENDPOINTS.RESETPASSWORD), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Password reset successfully! Redirecting...");
        setTimeout(() => navigate("/login"), 3000);
      } else {
        setErrorMessage(data.error || "Failed to reset password. Try again.");
      }
    } catch (error) {
      setErrorMessage("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="d-flex">
          <Link className="btn apply-btn" to="/OverallHomepage">
            Home Page
          </Link>
        </div>
      </div>

      <div className="background-container">
        <main className="login-content">
          <div className="login-form-container">
            <h1 className="login-form-header text-center">Reset Password</h1>
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            {message && <p className="success-message">{message}</p>}

            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <label htmlFor="password">New Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-section">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <div style={{ textAlign: "center" }}>
                <Link to="/login">Back to Login</Link>
              </div>

              <div className="login-text-center">
                <button
                  type="submit"
                  className="login-submit-button mt-4"
                  disabled={loading}
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </>
  );
};

export default ResetPassword;
