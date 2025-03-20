import React, { useState, useEffect } from "react";
import "./css/LoginPage.css";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; 
import { Link, useNavigate } from "react-router-dom";
import { API_ENDPOINTS, buildApiUrl } from './data/url';


const Login: React.FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>(""); 
    const [isModalOpen, setIsModalOpen] = useState(false); 
    const [errorMessage, setErrorMessage] = useState<string>(""); 
    const [username, setUsername] = useState<string>(""); 
    const [id, setId] = useState<number>(0); 
    const [loading, setLoading] = useState(false); 
    const navigate = useNavigate();
    
    useEffect(() => {
        // Check if user is already logged in
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            navigate(userData.role === "ADMIN" ? "/AdminHomePage" : "/DashboardPage");
        }
    }, [navigate]); 

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        
        // Reset error message and show loader
        setErrorMessage("");
        setLoading(true);
    
        try {
            const response = await fetch(buildApiUrl(API_ENDPOINTS.LOGIN), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
    
            // Process the response
            if (response.ok) {
                const user = await response.json();
                console.log("✅ Login Response:", user);
    
                // Store user data in session storage
                sessionStorage.setItem("user", JSON.stringify({
                    id: user.id,
                    username: user.username,
                    role: user.role,
                    companyId: user.companyId || null,
                }));
    
                sessionStorage.setItem("token", user.token);
    
                // Update state with user info
                setUsername(user.username);
                setId(user.id);
                
                // Hide loader and show success modal
                setLoading(false);
                setIsModalOpen(true);
    
                // Auto-redirect after delay
                setTimeout(() => {
                    setIsModalOpen(false);
                    navigate(user.role === "ADMIN" ? "/AdminHomePage" : "/DashboardPage");
                }, 2000);
            } else {
                // Handle authentication error
                setLoading(false);
                setErrorMessage("Invalid email or password");
            }
        } catch (error) {
            // Handle network/unexpected errors
            console.error("❌ Login Error:", error);
            setLoading(false);
            setErrorMessage("Something went wrong. Please try again.");
        }
    };
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            navigate(userData.role === "ADMIN" ? "/AdminHomePage" : "/DashboardPage");
        }
    };

    return (
        <>
            {/* Show loader overlay when loading is true */}
            {loading && <Loader />}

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
                        <h1 className="login-form-header text-center">Log in</h1>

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

                            {errorMessage && (
                                <div className="error-message text-center mt-3">
                                    <p style={{ color: "red" }}>{errorMessage}</p>
                                </div>
                            )}

                            <div className="login-partner-link text-center mt-3">
                                Don't have an account? <Link to="/ApplicationPage">Apply</Link>
                            </div>

                            <div className="forgot-password-link text-center mt-3">
                                <Link to="/forgot-password">Forgot Password?</Link> 
                            </div>

                            <div className="login-text-center">
                                <button 
                                    type="submit" 
                                    className="login-submit-button mt-4" 
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>
                            </div>
                        </form>
                    </div>
                </main>

                {/* Success Modal */}
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <img
                                src="/image/Logo.png"
                                alt="Gordon Foley Consulting Logo"
                                className="modal-logo"
                            />
                            <h2>Welcome Back {username}!</h2>
                            <p>
                                You've successfully logged in. Redirecting you to your {
                                JSON.parse(sessionStorage.getItem("user") || "{}").role === "ADMIN" 
                                    ? "Admin Home Page" 
                                    : "Dashboard"
                                } shortly...
                            </p>
                            <button className="close-button" onClick={handleCloseModal}>
                                Go to {
                                JSON.parse(sessionStorage.getItem("user") || "{}").role === "ADMIN" 
                                    ? "Admin Home Page" 
                                    : "Dashboard"
                                }
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Login;