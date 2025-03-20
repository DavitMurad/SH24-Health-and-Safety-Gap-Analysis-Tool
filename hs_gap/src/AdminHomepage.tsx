import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import "./css/AdminHomepage.css";
import { StringLiteral } from "typescript";
import { setComponentTypeToKeyInfo } from "echarts/types/src/util/model.js";

interface Company {
  id: number;
  name: string;
  addedDate: string;
  hasSummary: boolean;
  reportId: number | null;
<<<<<<< HEAD
  approved: boolean; // New field to track approval status
=======
>>>>>>> origin/main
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
<<<<<<< HEAD
  const [user, setUser] = useState<{ id:number; username: string; role: string } | null>(null);
=======
  const [user, setUser] = useState<{
    id: number;
    username: string;
    role: string;
  } | null>(null);
>>>>>>> origin/main
  const [showPopup, setShowPopup] = useState(false);
  const [appliedCount, setAppliedCount] = useState<number>(0);
  const [allCompaniesView, setAllCompaniesView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [listVisible, setListVisible] = useState(false);
  const navigate = useNavigate();
<<<<<<< HEAD
  
  // Only include companies that don't have a summary and are approved
  const gapAnalysisCompanies = companies.filter(
    (company) => !company.hasSummary && company.approved
=======
  const gapAnalysisCompanies = companies.filter(
    (company) => !company.hasSummary
>>>>>>> origin/main
  );

  const popupRef = useRef<HTMLDivElement>(null);
  const [companyReport, setCompanyReport] = useState<CompanyReport | null>(
    null
  );
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const { companyName } = useParams();
  const location = useLocation();
  const { companyId, reportId } = location.state || {};
<<<<<<< HEAD
  
=======

>>>>>>> origin/main
  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      const token = sessionStorage.getItem("token");
<<<<<<< HEAD
    
      console.log("🔹 Fetching companies with token:", token);
    
      try {
        // Use the new endpoint that includes approval status
        const response = await fetch("http://localhost:8080/api/companies/with-status-v2", {
          headers: { Authorization: `Bearer ${token}` },
        });
    
=======

      console.log("🔹 Fetching companies with token:", token);

      try {
        const response = await fetch("http://localhost:8080/api/companies", {
          headers: { Authorization: `Bearer ${token}` },
        });

>>>>>>> origin/main
        if (!response.ok) {
          console.error(`❌ Error fetching companies: ${response.status}`);
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
<<<<<<< HEAD
    
        const companiesData: Company[] = await response.json();
    
=======

        const companiesData: Company[] = await response.json();

>>>>>>> origin/main
        // 🔹 Fetch `reportId` for each company
        const updatedCompanies = await Promise.all(
          companiesData.map(async (company) => {
            const reportUrl = `http://localhost:8080/api/companyreports/company/${company.id}/reportId`;
<<<<<<< HEAD
            console.log(`📡 Fetching report ID for company ID ${company.id} → ${reportUrl}`);
    
=======
            console.log(
              `📡 Fetching report ID for company ID ${company.id} → ${reportUrl}`
            );

>>>>>>> origin/main
            try {
              const reportResponse = await fetch(reportUrl, {
                headers: { Authorization: `Bearer ${token}` },
              });
<<<<<<< HEAD
    
              console.log(`📌 Response status for ${company.id}:`, reportResponse.status);
    
              if (!reportResponse.ok) {
                throw new Error(`Report not found for company ID ${company.id}`);
              }
    
              const { reportId } = await reportResponse.json();
              console.log(`✅ Report ID for company ${company.name}:`, reportId);
    
              return { ...company, reportId };
            } catch (error) {
              console.warn(`⚠️ No report found for company ID ${company.id}, setting reportId to null`);
=======

              console.log(
                `📌 Response status for ${company.id}:`,
                reportResponse.status
              );

              if (!reportResponse.ok) {
                throw new Error(
                  `Report not found for company ID ${company.id}`
                );
              }

              const { reportId } = await reportResponse.json();
              console.log(
                `✅ Report ID for company ${company.name}:`,
                reportId
              );

              return { ...company, reportId };
            } catch (error) {
              console.warn(
                `⚠️ No report found for company ID ${company.id}, setting reportId to null`
              );
>>>>>>> origin/main
              return { ...company, reportId: null };
            }
          })
        );
<<<<<<< HEAD
    
=======

>>>>>>> origin/main
        console.log("📌 Updated API Response with reportId:", updatedCompanies);
        setCompanies(updatedCompanies);
      } catch (err) {
        setError((err as Error).message);
        console.error("❌ Failed to fetch companies:", err);
      } finally {
        setLoading(false);
      }
    };
<<<<<<< HEAD
    
    fetchCompanies();
  }, []);

  // Fetch applied count
  useEffect(() => {
    const fetchAppliedCount = async () => {
      const token = sessionStorage.getItem("token");
      
      try {
        const response = await fetch("http://localhost:8080/api/client/applied", {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const appliedClients = await response.json();
        setAppliedCount(appliedClients.length);
      } catch (err) {
        console.error("❌ Failed to fetch applied companies count:", err);
      }
    };
    
    fetchAppliedCount();
=======

    fetchCompanies();
>>>>>>> origin/main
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

  // Handle form submission for search (only search on submit, not dynamically)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (query.trim() === "") {
      setFilteredData([]);
      setListVisible(false);
      setAllCompaniesView(false);
      return;
    }

    const exactMatch = companies.filter(
      company => company.name.toLowerCase() === query.trim().toLowerCase()
    );

    setFilteredData(sortCompaniesByDate(exactMatch));
    setListVisible(true);
    setAllCompaniesView(false);
  };

  // Clear the search effect on query change - removing dynamic filtering
  useEffect(() => {
    if (query.trim() === "") {
      setFilteredData([]);
      setListVisible(false);
      setAllCompaniesView(false);
    }
  }, [query]);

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

  const createOrFetchCompanyReport = async (
    company: Company
  ): Promise<CompanyReport | null> => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      console.error("❌ No token found in session storage");
      return null;
    }

    try {
      let companyId = company.id;

      console.log(
        `📡 Sending request to API with companyId: ${companyId} and userId: ${user?.id}`
      );

      const response = await fetch(
        "http://localhost:8080/api/companyreports/newReport",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ cid: companyId, user: user?.id }),
        }
      );

      console.log("🔄 API Response Status:", response.status);

      if (!response.ok) {
        const errorText = await response.text(); // Read response error message
        console.error(
          `❌ Failed to create report: ${response.status} - ${errorText}`
        );
        alert(`Failed to create report: ${errorText}`);
        return null;
      }

      const companyReport = await response.json();
      console.log("✅ Successfully created report:", companyReport);
      return companyReport;
    } catch (error) {
      console.error("❌ Error creating company report:", error);
      alert("Something went wrong. Please try again.");
      return null;
    }
  };

  const handleCompanySelect = async (company: Company) => {
    setShowPopup(false);

    try {
      const cr = await createOrFetchCompanyReport(company);

      if (cr) {
        console.log("✅ Company Report Data:", cr);
        let companyId = cr.company.id;
        let reportId = cr.report.id;

        if (!companyId || companyId <= 0) {
          console.error("❌ Invalid Company ID received:", companyId);
          return;
        }

        const encodedCompanyName = encodeURIComponent(company.name);
        navigate(`/AdminCategories/company/${encodedCompanyName}`, {
          state: { companyId, reportId },
        });
      } else {
        alert("Something went wrong while fetching the report.");
      }
    } catch (error) {
      console.error("Error selecting company:", error);
      alert("Something went wrong. Please try again.");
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
<<<<<<< HEAD
  
=======

  // Function to ensure we have a valid report ID before navigation
  const ensureReportId = async (company: Company): Promise<number | null> => {
    if (company.reportId) return company.reportId;

    const token = sessionStorage.getItem("token");
    if (!token) return null;

    try {
      // Try to get the latest report for this company
      const response = await fetch(
        `http://localhost:8080/api/companyreports/company/${company.id}/latest-report`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) return null;

      const data = await response.json();
      console.log(
        `✅ Fetched latest report ID for company ${company.name}:`,
        data.reportId
      );
      return data.reportId;
    } catch (error) {
      console.error(
        `❌ Error fetching latest report for company ${company.id}:`,
        error
      );
      return null;
    }
  };

  // Handle click on company item
  const handleCompanyClick = async (
    company: Company,
    event: React.MouseEvent
  ) => {
    event.preventDefault(); // Prevent the default Link behavior

    // Show loading indicator
    setLoading(true);

    try {
      // Try to get a report ID if not already available
      if (!company.reportId) {
        console.log(
          `🔍 No reportId for company ${company.name}, trying to fetch latest report`
        );
        const latestReportId = await ensureReportId(company);

        if (!latestReportId) {
          alert(
            "No report available for this company. Please create a report first."
          );
          setLoading(false);
          return;
        }

        company.reportId = latestReportId;
      }

      console.log(
        `✅ Navigating to company ${company.name} with reportId ${company.reportId}`
      );

      // Now navigate with the guaranteed report ID
      navigate(`/admin/${encodeURIComponent(company.name)}`, {
        state: {
          companyId: company.id,
          reportId: company.reportId,
          name: company.name,
        },
      });
    } catch (error) {
      console.error(
        `❌ Error preparing navigation for company ${company.id}:`,
        error
      );
      alert("Error loading company summary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

>>>>>>> origin/main
  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown">
<<<<<<< HEAD
          <button 
            className="dropdown-btn"
            style={{
              display: "flex",
              visibility: "visible",
              backgroundColor: "#2aa9d7",
              color: "#ffffff",
              padding: "6px",
              border: "none",
              fontFamily: "Montserrat, sans-serif",
              fontWeight: "bold",
              marginRight: "20px",
              width: "200px",
              borderRadius: "25px",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {user?.username || "Admin"}
          </button>
=======
          <button className="dropdown-btn">{user?.username || "Admin"}</button>
>>>>>>> origin/main
          <div className="dropdown-content">
            <button className="dropdown-item" onClick={handleShowAllCompanies}>
              All Companies
            </button>
            <Link className="dropdown-item" to="/OverallHomepage">
              Home Page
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
        <form className="search-group" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-bar"
            placeholder="Search company by full name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            type="submit" 
            className="search-btn"
          >
            Search
          </button>
        </form>
        <div style={{ position: "relative", display: "inline-block" }}>
          <button
            className="btn new-summary"
            onClick={() => setShowPopup(true)}
          >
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
<<<<<<< HEAD
              {gapAnalysisCompanies.length > 9 ? "9+" : gapAnalysisCompanies.length}
=======
              {gapAnalysisCompanies.length > 9
                ? "9+"
                : gapAnalysisCompanies.length}
>>>>>>> origin/main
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
      {query.trim() === "" && !allCompaniesView && !listVisible && (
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
        ) : listVisible || allCompaniesView || filteredData.length > 0 ? (
          <>
            <ul className="company-list">
<<<<<<< HEAD
              {/* If in "All Companies" view, show all companies with summaries */}
              {allCompaniesView ? (
                companies
                  .filter((company) => company.hasSummary)
                  .map((company) => (
                    <li key={company.id} className="company-item">
                      <Link
                        to={`/admin/${encodeURIComponent(company.name)}`}
                        state={{
                          companyId: company.id,
                          reportId: company.reportId || null,
                          name: company.name,
                        }}
                        className="company-link"
                      >
                        <span className="company-name">{company.name}</span>
                        <span className="company-date">{company.addedDate}</span>
                      </Link>
                    </li>
                  ))
              ) : (
                // Otherwise, show filtered results (from exact search)
                filteredData
                  .filter((company) => company.hasSummary)
                  .map((company) => (
                    <li key={company.id} className="company-item">
                      <Link
                        to={`/admin/${encodeURIComponent(company.name)}`}
                        state={{
                          companyId: company.id,
                          reportId: company.reportId || null,
                          name: company.name,
                        }}
                        className="company-link"
                      >
                        <span className="company-name">{company.name}</span>
                        <span className="company-date">{company.addedDate}</span>
                      </Link>
                    </li>
                  ))
              )}
=======
              {companies
                .filter((company) => company.hasSummary)
                .map((company) => (
                  <li key={company.id} className="company-item">
                    <a
                      href="#"
                      onClick={(e) => handleCompanyClick(company, e)}
                      className="company-link"
                    >
                      <span className="company-name">{company.name}</span>
                      <span className="company-date">{company.addedDate}</span>
                    </a>
                  </li>
                ))}
>>>>>>> origin/main
            </ul>

            {filteredData.length === 0 && query.trim() !== "" && listVisible && (
              <p>No results found.</p>
            )}
          </>
        ) : null}
      </div>

      {/* Popup Modal for Gap Analysis Companies */}
      {showPopup && (
        <div className="popup-overlay" data-testid="popup-overlay">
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
            <button
              className="btn close-popup"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminHomepage;
