import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { Link } from "react-router-dom";

const PasswordSetup: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [confirmPasswordError, setConfirmPasswordError] = useState<string>("");

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const passwordRegex = /^(?=.*[a-z])(?=.*\d).{6,}$/;


  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");
    setErrorMessage("");

    let hasError = false;

    if (!email.trim()) {
        setEmailError("Email is required.");
        hasError = true;
    }

    if (!passwordRegex.test(password.trim())) {
        setPasswordError("Password must be 8+ characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character.");
        hasError = true;
    }

    if (password !== confirmPassword) {
        setConfirmPasswordError("Passwords do not match.");
        hasError = true;
    }

    if (hasError) return;
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
        setErrorMessage("Invalid or expired token.");
        return;
    }

    try {
        const response = await fetch(" https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/auth/setup-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password, token }),
        });

        console.log("Response Status:", response.status);

        if (response.ok) {
            setIsModalOpen(true);
            setTimeout(() => {
                setIsModalOpen(false);
                navigate("/login");
            }, 2000);
        } else {
            const errorText = await response.text();
            console.error("Server Error:", errorText);
            setErrorMessage(errorText || "Something went wrong. Try again.");
        }
    } catch (error) {
        console.error("Error setting password:", error);
        setErrorMessage("Failed to set password. Try again.");
    }
    setTimeout(() => {
      setIsModalOpen(false);
      navigate("/login", { replace: true });
  }, 2000);
};
    

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="d-flex">
          <Link className="btn apply-btn" to="/OverallHomepage" role="button">
            Home Page
          </Link>
        </div>
      </div>

      <div className="background-container">
        <main className="login-content">
          <div className="login-form-container">
            <h1 className="login-form-header text-center">Set Up Your Password</h1>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="form-section">
                {emailError && <p className="error-message">{emailError}</p>}
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* New Password */}
              <div className="login-form-section">
                {passwordError && <p className="error-message">{passwordError}</p>}
                <label htmlFor="password">New Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Confirm Password */}
              <div className="login-form-section">
                {confirmPasswordError && <p className="error-message">{confirmPasswordError}</p>}
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              {errorMessage && (
                <div className="error-message text-center mt-3">
                  <p style={{ color: "red" }}>{errorMessage}</p>
                </div>
              )}

              <div className="login-text-center">
                <button type="submit" className="login-submit-button mt-4">
                  Set Password
                </button>
              </div>
            </form>
          </div>
        </main>

        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <img src="/image/Logo.png" alt="Logo" className="modal-logo" />
              <h2>Password Set Successfully!</h2>
              <p>Redirecting you to the login page...</p>
              <button className="close-button" onClick={() => navigate("/login")}>
                Go to Login
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PasswordSetup;
