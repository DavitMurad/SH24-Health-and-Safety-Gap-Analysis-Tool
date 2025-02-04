import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import "./css/AdminHomepage.css";

interface Company {
  id: number;
  name: string;
  addedDate: string; // Format: YYYY-MM-DD
}

const AdminHomepage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [filteredData, setFilteredData] = useState<Company[]>([]);
  const [user, setUser] = useState<{ username: string; role: string } | null>(
    null
  );
  const navigate = useNavigate();

  // Fake company data
  const companies: Company[] = [
    { id: 1, name: "Apple", addedDate: "2023-01-05" },
    { id: 2, name: "Google", addedDate: "2022-12-15" },
    { id: 3, name: "Microsoft", addedDate: "2023-03-10" },
    { id: 4, name: "Amazon", addedDate: "2023-02-20" },
    { id: 5, name: "Tesla", addedDate: "2023-04-01" },
    { id: 6, name: "Tiktok", addedDate: "2024-04-22" },
    { id: 7, name: "Tencent", addedDate: "2021-01-01" },
    { id: 8, name: "NVIDIA", addedDate: "2025-01-01" },
    { id: 9, name: "Alphabet", addedDate: "2019-12-22" },
    { id: 10, name: "Meta", addedDate: "2015-11-22" },
  ];

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== "ADMIN") {
        navigate(parsedUser.role === "CLIENT" ? "/dashboard" : "/login");
      } else {
        setUser(parsedUser);
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Sort companies by date (newest first)
  const sortCompaniesByDate = (data: Company[]): Company[] => {
    return [...data].sort(
      (a, b) =>
        new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    );
  };

  // ✅ Handle Logout
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  // ✅ Update filtered list when query changes
  useEffect(() => {
    let results = companies;

    if (query.trim() !== "") {
      results = companies.filter((company) =>
        company.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredData(sortCompaniesByDate(results));
  }, [query]);

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown">
          <button className="dropdown-btn">{user?.username || "Admin"}</button>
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
            <div className="dropdown-content">
              <a href="#">Profile</a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
              >
                Logout
              </a>
            </div>
          </div>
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
        {filteredData.length > 0 ? (
          <ul className="company-list">
            {filteredData.map((company) => (
              <li key={company.id} className="company-item">
                <Link
                  to={`/admin/${company.name}`}
                  state={{ name: company.name }}
                  className="company-link"
                >
                  <span className="company-name">{company.name}</span>
                  <span className="company-date">{company.addedDate}</span>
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
