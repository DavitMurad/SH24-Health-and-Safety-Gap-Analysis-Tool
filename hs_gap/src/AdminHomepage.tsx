import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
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
}, []);

  const sortCompaniesByDate = (data: Company[]): Company[] => {
    return [...data].sort(
      (a, b) =>
        new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    );
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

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
          <button className="dropdown-btn">
            <FaUserCircle size={20} className="user-icon-margin" />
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
