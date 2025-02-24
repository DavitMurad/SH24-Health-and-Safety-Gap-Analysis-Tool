import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./css/AdminHomepage.css";
import { StringLiteral } from "typescript";
import { setComponentTypeToKeyInfo } from "echarts/types/src/util/model.js";

interface Company {
  id: number;
  name: string;
  addedDate: string;
  hasSummary: boolean;
}

interface Report {
  id: number;
  title: string;

}

interface CompanyReport {
  company: Company;
  report: Report;
  name: string;
}

const AdminHomepage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filteredData, setFilteredData] = useState<Company[]>([]);
  const [user, setUser] = useState<{ id:number; username: string; role: string } | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [appliedCount, setAppliedCount] = useState<number>(0);
  const [allCompaniesView, setAllCompaniesView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [listVisible, setListVisible] = useState(false);
  const navigate = useNavigate();
  const [gapAnalysisCompanies, setGapAnalysisCompanies] = useState<Company[]>([]);
  const popupRef = useRef<HTMLDivElement>(null);
  const [companyReport, setCompanyReport] = useState<CompanyReport | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null); 

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:8080/api/companies");
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data: Company[] = await response.json();
        setCompanies(data);
        // Filter companies that do not have a summary
        const companiesWithoutSummary = data.filter((company) => !company.hasSummary);
        setGapAnalysisCompanies(companiesWithoutSummary);
      } catch (err) {
        setError((err as Error).message);
        console.error("Failed to fetch companies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);

      if (parsedUser.role !== "ADMIN") {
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
    if (query.trim() === "") {
      setFilteredData([]);
      setListVisible(false);
      setAllCompaniesView(false);
    } else {
      const results = companies.filter((company) =>
        company.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredData(sortCompaniesByDate(results));
      setListVisible(true);
      setAllCompaniesView(false);
    }
  }, [query, companies]);

  const handleShowAllCompanies = () => {
    setQuery("");
    setFilteredData(sortCompaniesByDate(companies));
    setAllCompaniesView(true);
    setListVisible(true);
  };

  const handleBack = () => {
    setQuery("");
    setFilteredData([]);
    setAllCompaniesView(false);
    setListVisible(false);
  };

  //helper function to send data to create a report
  const createOrFetchCompanyReport = async (company: Company) => {
    const token = sessionStorage.getItem("token");
    console.log("Token being sent:", token);

    if (!token) {
      console.error("No token found in session storage");
      return;
    }
    try{
    let companyId = company.id;
    console.log(companyId);
    console.log(typeof(companyId));
    const response = fetch("http://localhost:8080/api/companyreports/newReport", {
      method: "POST",
      headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
      },
      
      body: JSON.stringify( {"cid":companyId, "user": user?.id}),
    
  });
  if ((await response).ok){
    console.log(response);
    let companyReport = (await response).json();
    return companyReport as unknown as CompanyReport;
  }
  else{
    console.log("Error creating companyreport")
  }

  }

  catch{
    alert("Something went wrong. Please try again.");
    return null
  }
  }

  //this takes you to the relevant admin categories page or creates a new report
  const handleCompanySelect = async (company: Company) =>{
    setShowPopup(false);
    const cr = createOrFetchCompanyReport(company);
    if(cr != null){
      console.log(cr);
        let companyId = (await cr)?.company.id;
        let reportId = (await cr)?.report.id;
        navigate("/AdminCategories", { state: { companyId, reportId } });
    }
    else{
      alert("Something went wrong")
    }
  };

  const handleOutsideClick = (e: MouseEvent) => {
    if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
      setShowPopup(false);
    }
  };
  useEffect(() => {
    if (showPopup) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [showPopup]);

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
        </div>
        <div style={{ position: "relative", display: "inline-block" }}>
          <button className="btn new-summary" onClick={() => setShowPopup(true)}>
            New Summary +
          </button>
          {gapAnalysisCompanies.length > 0 && (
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
              {gapAnalysisCompanies.length > 9 ? "9+" : gapAnalysisCompanies.length}
            </span>
          )}
        </div>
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
        {(listVisible || allCompaniesView || filteredData.length > 0) && (
          <div className="list-header">
            <span className="header-name">Company Name</span>
            <span className="header-date">Date of GAP Analysis Completion</span>
          </div>
        )}
        {loading ? (
          <p>Loading companies...</p>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (listVisible || allCompaniesView || filteredData.length > 0) ? (
          <>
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
            {filteredData.length === 0 && query.trim() !== "" && <p>No results found.</p>}
          </>
        ) : null}
      </div>

      {/* Popup Modal for Gap Analysis Companies */}
      {showPopup && (
        <div className="popup-overlay">
          <div
            className="popup-content"
            ref={popupRef}
            style={{ maxHeight: "300px", overflowY: "auto", width: "600px" }}
          >
            <h3>Select a Company for Gap Analysis</h3>
            {gapAnalysisCompanies.length > 0 ? (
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
            ) : (
              <p>No companies available for gap analysis.</p>
            )}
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
