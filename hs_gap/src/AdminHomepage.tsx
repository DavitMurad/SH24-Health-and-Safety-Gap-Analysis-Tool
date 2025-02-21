import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./css/AdminHomepage.css";

// Define the Company interface
interface Company {
  id: number;
  name: string;
  addedDate: string; // Format: YYYY-MM-DD
  slug: string;
}

interface Report {
  title: string,
  id: number,
}

interface CompanyReport {
  company: Company,
  report: Report,
}

const AdminHomepage: React.FC = () => {
  // State for search query, filtered results, user info, popup modal, and view mode
  const [query, setQuery] = useState("");
  const [filteredData, setFilteredData] = useState<Company[]>([]);
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);
  const [showPopup, setShowPopup] = useState(false); // Controls popup display
  const [appliedCount, setAppliedCount] = useState<number>(0);
  const [allCompaniesView, setAllCompaniesView] = useState(false);
  const [companyReport, setCompanyReport] = useState<CompanyReport | null>(null);

  const navigate = useNavigate();

  // Dummy company data for homepage
  /*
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
  */

  /*

  // Dummy companies for gap analysis in the popup
  const gapAnalysisCompanies: Company[] = [
    { id: 101, name: "Gap Analysis Company 1", addedDate: "2023-05-10" },
    { id: 102, name: "Gap Analysis Company 2", addedDate: "2023-06-15" },
    { id: 103, name: "Gap Analysis Company 3", addedDate: "2023-07-20" },
  ];
  */

  // Check user session on mount and set user state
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

    const fetchAppliedClientsCount = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/client/applied");
        if (!response.ok) throw new Error("Failed to fetch applied clients");
        const data = await response.json();
        setAppliedCount(data.length);
      } catch (err) {
        console.error("Failed to fetch applied clients count", err);
      }
    };

    fetchAppliedClientsCount();
  }, [navigate]);

  // Utility function to sort companies by addedDate (newest first)
  const sortCompaniesByDate = (data: Company[]): Company[] => {
    return [...data].sort(
      (a, b) =>
        new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    );
  };

  // Logout handler
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  // Trigger search on button click (no live suggestions)
  const handleSearch = () => {
    if (query.trim() === "") {
      setFilteredData([]);
      setAllCompaniesView(false);
      return;
    }
    const results = companies.filter((company) =>
      company.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredData(sortCompaniesByDate(results));
    setAllCompaniesView(false);
  };
  const handleShowAllCompanies = () => {
    setQuery("");
    setFilteredData(sortCompaniesByDate(companies));
    setAllCompaniesView(true);
  };

  const handleBack = () => {
    setQuery("");
    setFilteredData([]);
    setAllCompaniesView(false);
  };

  const handleCompanySelect = (company: Company) => {
    setShowPopup(false);
    let companyId = company.id;
    const response = fetch("http://localhost:8080/api/${user.id}/newReport", {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      
      body: JSON.stringify({ companyId }),
  });
    const companyReport = response;
    navigate("${user.id}/{}/");
  };

  return (
    <>
      {/* Navbar with dropdown displaying admin username */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown">
          <button className="dropdown-btn">
            <FaUserCircle size={20} className="user-icon-margin" />
            {user?.username || "Admin"}
          </button>
          <div className="dropdown-content">
            <button className="dropdown-item" onClick={handleShowAllCompanies}>
              All Companies
            </button>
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
          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>
        <button className="btn new-summary" onClick={() => setShowPopup(true)}>
          New Summary +
        </button>
        <div style={{ position: "relative", display: "inline-block" }}>
          <Link className="btn new-summary" to="/admin/applied-companies">
            Applied Companies
          </Link>
          {appliedCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                backgroundColor: "red",
                color: "white",
                borderRadius: "50%",
                padding: "4px 8px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {appliedCount > 9 ? "9+" : appliedCount}
            </span>
          )}
        </div>
      </div>

      <hr />

      {/* Back button for All Companies view */}
      {allCompaniesView && (
        <div className="back-button-container">
          <button className="back-btn" onClick={handleBack}>
            Back
          </button>
        </div>
      )}

      {/* Render logo in white space under search bar when no search is active */}
      {query.trim() === "" && !allCompaniesView && (
        <div className="logo-container">
          <img src="/image/Logo.png" alt="Logo" className="logo" />
        </div>
      )}

      {/* Results Section with header row always shown when there are results */}
      <div className="results">
        {(allCompaniesView || filteredData.length > 0) && (
          <div className="list-header">
            <span className="header-name">Company Name</span>
            <span className="header-date">Date of GAP Analysis Completion</span>
          </div>
        )}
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

      {/* Popup Modal for Gap Analysis Companies */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Select a Company for Gap Analysis</h3>
            <ul className="popup-company-list">
              {gapAnalysisCompanies.map((company) => (
                <li
                  key={company.id}
                  className="popup-company-item"
                  onClick={() => handleCompanySelect(company)}
                >
                  {company.name}
                </li>
              ))}
            </ul>
            <button className="btn close-popup" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminHomepage;
