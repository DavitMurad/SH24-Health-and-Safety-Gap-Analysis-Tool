import React, { useState } from "react";
import "./css/LoginPage.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";

const Login: React.FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>(""); 
    const [isModalOpen, setIsModalOpen] = useState(false); 
    const [errorMessage, setErrorMessage] = useState<string>(""); 
    const navigate = useNavigate();

    // Handler for form submission
    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault(); // Prevent default form submission

        try {
            const response = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
                const user = await response.json()
                localStorage.setItem("user", JSON.stringify(user));
                setIsModalOpen(true);

                setTimeout(() => {
                    setIsModalOpen(false);
                    navigate("/DashboardPage");
                }, 2000);
            } else {
                setErrorMessage("Invalid email or password");
            }
        } catch (error) {
            console.error("Error during login:", error);
            setErrorMessage("Something went wrong. Please try again.");
        }
    };

    // Handler to close the modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
        navigate("/DashboardPage");
    };

    return (
        <>
            {/* Navbar with Home Page button */}
            <div className="navbar">
                <Navbar />
                <div className="d-flex">
                    <Link className="btn apply-btn" to="/OverallHomepage" role="button">
                        Home Page
                    </Link>
                </div>
            </div>

            {/* Main Login Content */}
            <div className="background-container">
                <main className="login-content">
                    <div className="login-form-container">
                        {/* Header */}
                        <h1 className="login-form-header text-center">Log in</h1>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit}>
                            <div className="form-section">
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
                            <div className="login-form-section">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Display error message */}
                            {errorMessage && (
                                <div className="error-message text-center mt-3">
                                    <p style={{ color: "red" }}>{errorMessage}</p>
                                </div>
                            )}

                            {/* Register link */}
                            <div className="login-partner-link text-center mt-3">
                                Don’t have an account? <Link to="/ApplicationPage">Apply</Link>
                            </div>

                            {/* Submit Button */}
                            <div className="login-text-center">
                                <button type="submit" className="login-submit-button mt-4">
                                    Login
                                </button>
                            </div>
                        </form>
                    </div>
                </main>

                {/* Modal for confirmation message */}
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <img
                                src="/image/Logo.png"
                                alt="Gordon Foley Consulting Logo"
                                className="modal-logo"
                            />
                            <h2>Welcome Back!</h2>
                            <p>You've successfully logged in. Redirecting you shortly...</p>
                            <button className="close-button" onClick={handleCloseModal}>
                                Go to Dashboard Page
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Login;