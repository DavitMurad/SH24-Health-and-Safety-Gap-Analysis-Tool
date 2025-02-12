import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import "./css/AdminHomepage.css";


interface Report {
  title: string,

}


interface CompanyReport {
  company: Company,
  report: Report,
  slug: string,
};

interface Company {
  id: number;
  address: string;
  slug: string;
  name: string;
  industry: string;
};

const AdminHomepage: React.FC = () => {
  const [query, setQuery] = useState("");
  //const [filteredData, setFilteredData] = useState<Company[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [user, setUser] = useState<{ username: string; role: string; id: number} | null>(null);
  const navigate = useNavigate();


  useEffect(() => {
      const token = sessionStorage.getItem("token");
      console.log("Token being sent:", token);
  
      if (!token) {
        console.error("No token found in session storage");
        return;
      }

    const storedUser = sessionStorage.getItem("user");
    console.log("AdminHomepage - Stored User:", storedUser);

    if (!storedUser) {
        console.log("No user found, redirecting to login");
        navigate("/login", { replace: true });
        return;
    }

    try {
        const parsedUser = JSON.parse(storedUser);
        console.log("AdminHomepage - Parsed User Role:", parsedUser.role);

        if (parsedUser.role !== "ADMIN") {
            console.log("Redirecting to /dashboard (CLIENT detected)");
            navigate("/dashboard", { replace: true });
        } else {
            setUser(parsedUser);
        }
    } catch (error) {
        console.error("AdminHomepage - Error parsing user data:", error);
        sessionStorage.clear();
        navigate("/login", { replace: true });
    }

fetch("http://localhost:8080/api/companyreports/{user.id}", {
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
})
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => setCompanies[(data)])
  .catch((error) => console.error("Error fetching companies:", error));
}, [sessionStorage.getItem("token")]); // Ensure updates on token change


  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown">
          <button className="dropdown-btn">
            {user?.username || "Admin"}
          </button>
          <div className="dropdown-content">
            <Link className="dropdown-item" to="/profile">
              Profile
            </Link>
            <Link className="dropdown-item" to="/settings">
              Settings
            </Link>
            <button className="dropdown-item" onClick={handleLogout}>
              Logout
            </button>
          </div>
          <button className="btn btn-danger ml-2" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Page Title & Search Bar */}
      <div className="title">
        <h2 className="summary">Company Summaries</h2>
        <div className="search-group">
          <input
            type="text"
            className="search-bar"
            placeholder="Search company..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {/* Changed /NewSummary to /AdminCategories */}
        <Link className="btn new-summary" to="/AdminCategories" role="button">
          New Summary
        </Link>
      </div>

      <hr />

      {/* Search Results */}
      <div className="results">
        {companies.length > 0 ? (
          <ul className="company-list">
            {companies.map((company) => (
              <li key={company.id} className="company-item" onClick={() => navigate(`/companyreports/${company.slug}`)}>
                <Link
                  to={`/admin/${company.name}`}
                  state={{ name: company.name }}
                  className="company-link"
                >
                  <span className="company-name">{company.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          query && <p>No results found.</p>
        )}
      </div>
    </>
  );
};

export default AdminHomepage;
