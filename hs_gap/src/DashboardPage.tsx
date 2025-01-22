import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import { Link, useNavigate } from "react-router-dom";
import "./css/DashboardPage.css";
import { FaUserCircle } from "react-icons/fa"; // Importing user profile icon

interface Category {
  categoryName: string;
  slug: string;
}

interface Category{
    id: number;
    categoryName: string;
    slug: string;
}

function Dashboard() {
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null
  );
  const [cats, setCategories] = useState<Category[]>([]);
  const navigate = useNavigate();


  useEffect(() => {
    // Fetch the user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser)); // Parse and set the user data
    } else {
      // If no user data exists, redirect to the login page
      navigate("/login");
    }
  }, [navigate]);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            navigate("/login");
        }
    }, [navigate]);


  useEffect(() => {
    // fetch categories
    fetch("http://localhost:8080/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  const row1 = cats.slice(0, 4);
  const row2 = cats.slice(4, 8);
  const row3 = cats.slice(8, 12);
  const sumOps = ["View Summary", "Download Summary"];

  const handleLogout = () => {
    localStorage.removeItem("user"); // Clear user data from localStorage
    navigate("/login"); // Redirect to the login page
  };


  return (
    <>
      {/* Navbar container */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown" style={{ marginLeft: "auto" }}>
          {/* Dropdown button using CSS hover with user icon */}
          <button className="dropdown-btn">
            <FaUserCircle size={20} className="user-icon-margin" />
            {user?.username || "Guest"}
          </button>
          {/* Dropdown content */}
          <div className="dropdown-content">
            <Link className="dropdown-item" to="/OverallHomepage">
              Home Page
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

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };


      {/* Welcome Message */}
      <div className="welcome-heading">
        Welcome to your dashboard, {user?.username || "Guest"}!
      </div>
      <div className="welcome-message">
        Click on a category to view results
      </div>

      {/* Category Buttons */}
      <div className="row1">
        {row1.map((cat, index) => (
          <button
            className="btn btn-primary"
            type="button"
            key={index}
            onClick={() => navigate(cat.slug)}
          >
            {cat.categoryName}
          </button>
        ))}
      </div>
      <div className="row2">
        {row2.map((cat, index) => (
          <button
            className="btn btn-primary"
            type="button"
            key={index}
          >
            {cat.categoryName}
          </button>
        ))}
      </div>
      <div className="row3">
        {row3.map((cat, index) => (
          <button
            className="btn btn-primary"
            type="button"
            key={index}
          >
            {cat.categoryName}
          </button>
        ))}
      </div>

      {/* Summary Options */}
      <div className="summary-options">
        {sumOps.map((option, index) => (
          <button className="btn btn-summary" type="button" key={index}>
            {option}
          </button>
        ))}
      </div>
    </>
  );
}

export default Dashboard;


// interface Category{
//     categoryName: string;
//     slug: string;
// }

// function Dashboard() {
//     const [user, setUser] = useState<{ username: string; email: string } | null>(null);
//     const [cats, setCategories] = useState<Category[]>([]);
//     const navigate = useNavigate();

//     useEffect(() => {
//         // Fetch the user data from localStorage
//         const storedUser = localStorage.getItem("user");
//         if (storedUser) {
//             setUser(JSON.parse(storedUser)); // Parse and set the user data
//         } else {
//             // If no user data exists, redirect to the login page
//             navigate("/login");
//         }
//     }, [navigate]);

//     useEffect(() => {

//         fetch('http://localhost:8080/categories')
//        .then(response => response.json())
//       .then(data => setCategories(data))
//       .catch(error => console.error('Error fetching categories:', error));
//     }, []);

//     const categories = [
//         "Policy",
//         "Management",
//         "Documented System",
//         "Meetings",
//         "Performance Measurement",
//         "Committee & Representatives",
//         "Investigation Process",
//         "Incident Reporting",
//         "Training Plan",
//         "Risk Management Process",
//         "Audit & Inspection Process",
//         "Improvement Plan",
//     ];
//     const row1 = cats.slice(0, 4);
//     const row2 = cats.slice(4, 8);
//     const row3 = cats.slice(8, 12);
//     const sumOps = ["View Summary", "Download Summary"];

//     const handleLogout = () => {
//         localStorage.removeItem("user");
//         navigate("/login");
//     };

//     return (
//         <>
//             {/* Navbar */}
//             <div className="navbar">
//                 <Navbar />
//                 <div className="d-flex">
//                     <Link className="btn apply-btn" to="/OverallHomepage" role="button">
//                         Home Page
//                     </Link>
//                     <button className="btn btn-danger ml-2" onClick={handleLogout}>
//                         Logout
//                     </button>
//                 </div>
//             </div>

//             {/* Welcome Message */}
//             <div className="welcome-heading">
//                 Welcome to your dashboard, {user?.username || "Guest"}!
//             </div>
//             <div className="welcome-message">Click on a category to view results</div>

//             {/* Category Buttons */}
//             <div className="rows">

            
//             <div className="row1">
//                 {row1.map((cat, index) => (
//                     <button className="btn btn-primary" type="button" key={index} onClick={() => navigate(cat.slug)}>
//                         {cat.categoryName}
//                     </button>
//                 ))}
//             </div>
//             <div className="row2">
//                 {row2.map((cat, index) => (
//                     <button className="btn btn-primary" type="button" key={index}>
//                         {cat.categoryName}
//                     </button>
//                 ))}
//             </div>
//             <div className="row3">
//                 {row3.map((cat, index) => (
//                     <button className="btn btn-primary" type="button" key={index}>
//                         {cat.categoryName}
//                     </button>
//                 ))}
//             </div>

//             </div>

//             {/* Summary Options */}
//             <div className="summary-options">
//                 {sumOps.map((option, index) => (
//                     <button className="btn btn-summary" type="button" key={index}>
//                         {option}
//                     </button>
//                 ))}
//             </div>
//         </>
//     );
// }

// export default Dashboard;
