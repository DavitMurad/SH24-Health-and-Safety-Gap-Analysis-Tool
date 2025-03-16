import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { Link } from "react-router-dom";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter your email.");
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(" https://hs-gap-spring.internal.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/api/client/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("A password reset link has been sent to your email.");
      } else {
        setErrorMessage(data.error || "Something went wrong.");
      }
    } catch (err) {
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
          <Link className="btn apply-btn" to="/OverallHomepage">Home Page</Link>
        </div>
      </div>


      <div className="background-container">
        <main className="login-content">
          <div className="login-form-container">
            <h1 className="login-form-header text-center">Forgot Password</h1>

 
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            {message && <p className="success-message">{message}</p>}

            <form onSubmit={handleSubmit}>
  
              <div className="form-section">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>


              <div className="login-text-center">
                <button type="submit" className="login-submit-button mt-4" disabled={loading}>
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </div>
            </form>

            <p className="back-to-login">
              <Link to="/login">Back to Login</Link>
            </p>
          </div>
        </main>
      </div>
    </>
  );
};

export default ForgotPassword;
