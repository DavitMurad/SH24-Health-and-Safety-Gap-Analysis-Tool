import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Loader from "./Component/Loader"; // Import the Loader component
import "./css/AdminHomepage.css";
import "./css/Dropdown.css"; // Import shared dropdown styles
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';

interface Company {
  id: number;
  name: string;
  addedDate: string;
  hasSummary: boolean;
  reportId: number | null;
  approved: boolean; // New field to track approval status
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
  const [user, setUser] = useState<{
    id: number;
    username: string;
    role: string;
  } | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [appliedCount, setAppliedCount] = useState<number>(0);
  const [allCompaniesView, setAllCompaniesView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false); // For company-specific actions
  const [error, setError] = useState<string | null>(null);
  const [listVisible, setListVisible] = useState(false);
  const [refreshFlag, setRefreshFlag] = useState(0); // Add this for detecting navigation changes
  const navigate = useNavigate();

  // Only include companies that don't have a summary and are approved
  const gapAnalysisCompanies = companies.filter(
    (company) => !company.hasSummary && company.approved
  );

  const popupRef = useRef<HTMLDivElement>(null);
  const [companyReport, setCompanyReport] = useState<CompanyReport | null>(
    null
  );
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const { companyName } = useParams();
  const location = useLocation();
  const { companyId, reportId } = location.state || {};

  // Add a useEffect to detect when the user navigates back to this page
  useEffect(() => {
    // This will trigger a refresh when returning to the page
    setRefreshFlag((prev) => prev + 1);
  }, [location.pathname]);

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      const token = sessionStorage.getItem("token");

      console.log("🔹 Fetching companies with token:", token);

      try {
        // Use the new endpoint that includes approval status
        const response = await fetch(
          `${API_BASE_URL}/api/companies/with-status-v2`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!response.ok) {
          console.error(`❌ Error fetching companies: ${response.status}`);
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const companiesData: Company[] = await response.json();

        // 🔹 Fetch `reportId` for each company
        const updatedCompanies = await Promise.all(
          companiesData.map(async (company) => {
            const reportUrl = `${API_BASE_URL}/api/companyreports/company/${company.id}/reportId`;
            console.log(
              `📡 Fetching report ID for company ID ${company.id} → ${reportUrl}`
            );

            try {
              const reportResponse = await fetch(reportUrl, {
                headers: { Authorization: `Bearer ${token}` },
              });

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
              return { ...company, reportId: null };
            }
          })
        );

        console.log("📌 Updated API Response with reportId:", updatedCompanies);
        setCompanies(updatedCompanies);
      } catch (err) {
        setError((err as Error).message);
        console.error("❌ Failed to fetch companies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, [refreshFlag]); // Add refreshFlag as a dependency to refresh data when navigating

  // Fetch applied count
  useEffect(() => {
    const fetchAppliedCount = async () => {
      const token = sessionStorage.getItem("token");

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/client/applied`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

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
  }, [refreshFlag]); // Also refresh applied count when navigation occurs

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
      (company) => company.name.toLowerCase() === query.trim().toLowerCase()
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
        `${API_BASE_URL}/api/companyreports/newReport`,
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
    setActionLoading(true); // Show loader for this specific action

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
    } finally {
      setActionLoading(false); // Hide loader whether successful or not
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

  // Function to ensure we have a valid report ID before navigation
  const ensureReportId = async (company: Company): Promise<number | null> => {
    if (company.reportId) return company.reportId;

    const token = sessionStorage.getItem("token");
    if (!token) return null;

    try {
      // Try to get the latest report for this company
      const response = await fetch(
        `${API_BASE_URL}/api/companyreports/company/${company.id}/latest-report`,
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
    setActionLoading(true); // Show loader for this specific action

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
          setActionLoading(false);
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
      setActionLoading(false); // Hide loader whether successful or not
    }
  };

  return (
    <>
      {/* Show loader when initial data is loading or when performing actions */}
      {(loading || actionLoading) && <Loader />}

      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {user?.username || "Admin"}
            </button>
            <div className="dropdown-content">
              <button
                className="dropdown-item"
                onClick={handleShowAllCompanies}
              >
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
            disabled={loading || actionLoading}
          >
            Search
          </button>
        </form>
        <div style={{ position: "relative", display: "inline-block" }}>
          <button
            className="btn new-summary"
            onClick={() => setShowPopup(true)}
            disabled={loading || actionLoading}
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
              {gapAnalysisCompanies.length > 9
                ? "9+"
                : gapAnalysisCompanies.length}
            </span>
          )}
        </div>

        <div style={{ position: "relative", display: "inline-block" }}>
          <Link
            className="btn new-summary"
            to="/admin/applied-companies"
            style={{
              pointerEvents: loading || actionLoading ? "none" : "auto",
            }}
          >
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
          <button
            className="back-btn"
            onClick={handleBack}
            disabled={loading || actionLoading}
          >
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

        {/* Error display */}
        {!loading && error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Company List */}
        {!loading &&
          !error &&
          (listVisible || allCompaniesView || filteredData.length > 0) && (
            <>
              <ul className="company-list">
                {/* If in "All Companies" view, show all companies with summaries */}
                {allCompaniesView
                  ? companies
                      .filter((company) => company.hasSummary)
                      .map((company) => (
                        <li key={company.id} className="company-item">
                          <a
                            href="#"
                            onClick={(e) => handleCompanyClick(company, e)}
                            className="company-link"
                          >
                            <span className="company-name">{company.name}</span>
                            <span className="company-date">
                              {company.addedDate}
                            </span>
                          </a>
                        </li>
                      ))
                  : // Otherwise, show filtered results (from exact search)
                    filteredData
                      .filter((company) => company.hasSummary)
                      .map((company) => (
                        <li key={company.id} className="company-item">
                          <a
                            href="#"
                            onClick={(e) => handleCompanyClick(company, e)}
                            className="company-link"
                          >
                            <span className="company-name">{company.name}</span>
                            <span className="company-date">
                              {company.addedDate}
                            </span>
                          </a>
                        </li>
                      ))}
              </ul>

              {filteredData.length === 0 &&
                query.trim() !== "" &&
                listVisible && <p>No results found.</p>}
            </>
          )}
      </div>

      {/* Popup Modal for Gap Analysis Companies */}
      {showPopup && (
        <div className="popup-overlay" data-testid="popup-overlay">
          <div
            className="popup-content"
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

      {/* Add CSS for error message */}
      <style>
        {`
          .error-message {
            background-color: #ffebee;
            border: 1px solid #f44336;
            color: #d32f2f;
            padding: 15px;
            border-radius: 4px;
            margin: 20px 0;
            text-align: center;
          }
        `}
      </style>
    </>
  );
};

export default AdminHomepage;
