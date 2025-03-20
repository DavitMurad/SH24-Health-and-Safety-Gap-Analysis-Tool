import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader";
import "./css/OverallHomepage.css";
import { Link, useNavigate } from "react-router-dom";
import "./css/DashboardPage.css";
import "./css/Dropdown.css";
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';
import { jsPDF } from "jspdf"; // Import jsPDF

interface Category {
  id: number;
  categoryName: string;
  slug: string;
}

interface EvaluationData {
  category: string;
  improvementActions?: { title: string; description: string }[];
  totalScore: string;
}

function Dashboard() {
  const [user, setUser] = useState<{ username: string; email: string; companyId?: number } | null>(
    null
  );
  const [cats, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [evaluationData, setEvaluationData] = useState<EvaluationData[]>([]);
  const [pdfGenerating, setPdfGenerating] = useState<boolean>(false);
  const [latestReportId, setLatestReportId] = useState<string | null>(null);
  const navigate = useNavigate();

  const normalizeSlug = (name: string) => {
    return name
      .replace(/H&S/gi, "")
      .replace(/\s+/g, "")
      .toLowerCase();
  };

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    console.log("Token before API call:", token);

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== "CLIENT") {
        navigate(parsedUser.role === "ADMIN" ? "/AdminHomePage" : "/login");
      } else {
        setUser(parsedUser);
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    console.log("Token being sent:", token);

    if (!token) {
      console.error("No token found in session storage");
      return;
    }

    setLoading(true);

    fetch(buildApiUrl(API_ENDPOINTS.CATEGORIES), {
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
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
        setLoading(false);
      });
  }, []);

  // Slice categories into rows
  const row1 = Array.isArray(cats) ? cats.slice(0, 4) : [];
  const row2 = Array.isArray(cats) ? cats.slice(4, 8) : [];
  const row3 = Array.isArray(cats) ? cats.slice(8, 12) : [];

  // Logout handler
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  const handleViewSummary = () => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      const companyId = parsedUser.companyId;

      fetch(
        `${API_BASE_URL}/api/companyreports/company/${companyId}/latest-report`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          // Save the latest report ID
          setLatestReportId(data.reportId);
          // Navigate to the summary page with the latest report ID
          navigate(`/ClientSummaryPage/${companyId}/${data.reportId}`);
        })
        .catch((error) => {
          console.error("Error fetching latest report:", error);
          alert("Could not fetch the latest report. Please try again.");
        });
    } catch (error) {
      console.error("Error parsing user data:", error);
      navigate("/login");
    }
  };

  // Function to fetch evaluation data for PDF download
  const fetchEvaluationData = async () => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      const companyId = parsedUser.companyId;

      if (!companyId) {
        console.error("Missing companyId in user session.");
        alert("Could not find company information. Please try logging in again.");
        return;
      }

      // First get the latest report ID if we don't have it
      if (!latestReportId) {
        const reportResponse = await fetch(
          `${API_BASE_URL}/api/companyreports/company/${companyId}/latest-report`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!reportResponse.ok) {
          throw new Error(`HTTP error! Status: ${reportResponse.status}`);
        }

        const reportData = await reportResponse.json();
        setLatestReportId(reportData.reportId);
        
        // Now fetch the evaluation data with the report ID
        const dataResponse = await fetch(
          `${API_BASE_URL}/api/unified/categories-with-details/${companyId}/${reportData.reportId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!dataResponse.ok) {
          throw new Error(`HTTP error! Status: ${dataResponse.status}`);
        }

        const data = await dataResponse.json();
        
        // Map the data to the format we need
        const mappedData = data.map((category: any) => {
          const improvementActions =
            category.points
              ?.flatMap((point: any) =>
                point.improvementActions?.map((action: any) => ({
                  pointId: point.pointId,
                  pointTitle: point.title || "No Description Available",
                  description: action.description || "No Action Provided",
                }))
              )
              .filter(Boolean) || [];

          return {
            category: category.categoryName || "Unknown Category",
            improvementActions:
              improvementActions.length > 0 ? improvementActions : undefined,
            totalScore: category.overallCategoryScore
              ? `${Math.round(category.overallCategoryScore * 10)}/50`
              : "N/A",
          };
        });

        setEvaluationData(mappedData);
        return mappedData;
      } else {
        // If we already have the latest report ID, use it
        const dataResponse = await fetch(
          `${API_BASE_URL}/api/unified/categories-with-details/${companyId}/${latestReportId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!dataResponse.ok) {
          throw new Error(`HTTP error! Status: ${dataResponse.status}`);
        }

        const data = await dataResponse.json();
        
        // Map the data to the format we need
        const mappedData = data.map((category: any) => {
          const improvementActions =
            category.points
              ?.flatMap((point: any) =>
                point.improvementActions?.map((action: any) => ({
                  pointId: point.pointId,
                  pointTitle: point.title || "No Description Available",
                  description: action.description || "No Action Provided",
                }))
              )
              .filter(Boolean) || [];

          return {
            category: category.categoryName || "Unknown Category",
            improvementActions:
              improvementActions.length > 0 ? improvementActions : undefined,
            totalScore: category.overallCategoryScore
              ? `${Math.round(category.overallCategoryScore * 10)}/50`
              : "N/A",
          };
        });

        setEvaluationData(mappedData);
        return mappedData;
      }
    } catch (error) {
      console.error("Error fetching evaluation data:", error);
      alert("Failed to fetch data for the summary. Please try again.");
      return null;
    }
  };

  // Function to generate and download PDF
  const downloadSummaryPDF = async () => {
    setPdfGenerating(true);
    
    try {
      const data = await fetchEvaluationData();
      
      if (!data || data.length === 0) {
        alert("No data available to generate PDF.");
        setPdfGenerating(false);
        return;
      }
      
      const doc = new jsPDF();
      
      // Add logo (adjust path if needed)
      try {
        const logo = '/image/pdf_heading.jpg'; 
        doc.addImage(logo, 'JPEG', 20, 10, 120, 30);
      } catch (logoError) {
        console.error("Error adding logo:", logoError);
        // Continue without logo if there's an error
      }
      
      // Add title with more space
      const userName = user?.username || "Guest"; 
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text(`${userName}'s Summary Report`, 20, 60);
      
      // Add date
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      const today = new Date().toLocaleDateString();
      doc.text(`Date: ${today}`, 20, 70);
      
      // Add line separator
      doc.setLineWidth(0.5);
      doc.line(20, 75, 190, 75);
      
      // Table header with better spacing
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text("Element No.", 20, 90);
      doc.text("GAP Element", 60, 90);
      doc.text("Total Score", 160, 90);
      
      // Add header underline
      doc.setLineWidth(0.3);
      doc.line(20, 94, 190, 94);
      
      // Reset font for data
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      
      // Add table data with more breathing room
      let yPosition = 105;
      
      data.forEach((item, index) => {
        // Check if we need a new page
        if (yPosition > 270) {
          doc.addPage();
          yPosition = 30;
        }
        
        doc.text((index + 1).toString(), 20, yPosition); 
        
        // Ensure the category text doesn't exceed the column width
        const categoryText = item.category;
        if (doc.getTextWidth(categoryText) > 90) {
          const firstPart = categoryText.substring(0, 35) + "...";
          doc.text(firstPart, 60, yPosition);
        } else {
          doc.text(categoryText, 60, yPosition);
        }
        
        doc.text(item.totalScore, 160, yPosition);
        
        // Add a subtle separator line between rows
        if (index < data.length - 1) {
          doc.setDrawColor(200, 200, 200);
          doc.setLineWidth(0.1);
          doc.line(20, yPosition + 5, 190, yPosition + 5);
        }
        
        // Add more space between rows
        yPosition += 15;
      });
      
      // Add footer
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text('Generated by Health & Safety Gap Analysis System', 105, 285, { align: 'center' });
      
      // Save PDF
      doc.save(`${userName}_Summary_Report.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    } finally {
      setPdfGenerating(false);
    }
  };

  return (
    <>
      {/* Show Loader while fetching or generating PDF */}
      {(loading || pdfGenerating) && <Loader />}

      {/* Add blur effect when loading */}
      <div className={loading || pdfGenerating ? "loading-blur" : ""}>
        {/* Navbar */}
        <div className="navbar">
          <Navbar />
          <div className="dropdown-container">
            <div className="dropdown">
              <button className="dropdown-btn">
                {user?.username || "Guest"}
              </button>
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
        </div>

        {/* Welcome Message */}
        <div className="welcome-heading">
          Welcome to your dashboard, {user?.username || "Guest"}!
        </div>
        <div className="welcome-message">
          Click on a category to view results
        </div>

        {/* Category Buttons */}
        {cats.length === 0 ? (
          <p>No categories available</p>
        ) : (
          <>
            <div className="row1">
              {row1.map((cat, index) => (
                <button
                  className="btn btn-primary"
                  key={index}
                  onClick={() =>
                    navigate(`/categories/${normalizeSlug(cat.categoryName)}`)
                  }
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
            <div className="row2">
              {row2.map((cat, index) => (
                <button
                  className="btn btn-primary"
                  key={index}
                  onClick={() =>
                    navigate(`/categories/${normalizeSlug(cat.categoryName)}`)
                  }
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
            <div className="row3">
              {row3.map((cat, index) => (
                <button
                  className="btn btn-primary"
                  key={index}
                  onClick={() =>
                    navigate(`/categories/${normalizeSlug(cat.categoryName)}`)
                  }
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Summary Options */}
        <div className="summary-options">
          <button className="btn-summary" onClick={handleViewSummary}>
            View Summary
          </button>
          <button 
            className="btn-summary" 
            onClick={downloadSummaryPDF}
            disabled={pdfGenerating}
          >
            {pdfGenerating ? "Generating PDF..." : "Download Summary"}
          </button>
        </div>
      </div>
    </>
  );
}

export default Dashboard;