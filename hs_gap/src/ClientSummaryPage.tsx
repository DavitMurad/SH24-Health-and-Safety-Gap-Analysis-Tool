import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./css/ClientSummaryPage.css";
import { FaArrowLeft } from "react-icons/fa";
import { jsPDF } from "jspdf";
import Loader from "./Component/Loader"; // Import the Loader component

const ClientSummaryPage: React.FC = () => {
  const [user, setUser] = useState<{
    id: number;
    username: string;
    companyId?: number;
  } | null>(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [evaluationData, setEvaluationData] = useState<
    {
      category: string;
      improvementActions?: { title: string; description: string }[];
      totalScore: string;
    }[]
  >([]);
  const { companyId, reportId } = useParams<{
    companyId: string;
    reportId: string;
  }>();

  const [loading, setLoading] = useState<boolean>(true);
  const [pdfGenerating, setPdfGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("🔹 Checking User Authentication...");
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      console.warn("❌ No user found. Redirecting to login...");
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      console.log("✅ User Found:", parsedUser);

      if (parsedUser.role !== "ADMIN" && parsedUser.role !== "CLIENT") {
        navigate("/login");
      }

      if (!parsedUser.companyId) {
        console.error("❌ Missing companyId in user session.");
        return;
      }

      setUser(parsedUser);
    } catch (error) {
      console.error("❌ Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const fetchEvaluationData = async () => {
      if (!companyId || !reportId) {
        console.error("❌ Missing companyId or reportId. Cannot fetch scores.");
        setError("Required parameters missing. Unable to fetch scores.");
        setLoading(false);
        return;
      }

      setLoading(true);
      const token = sessionStorage.getItem("token");

      console.log(
        "🔑 Token being used:",
        token ? "Token exists" : "No token found"
      );

      try {
        const response = await fetch(
          `http://localhost:8080/api/unified/categories-with-details/${companyId}/${reportId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        console.log("📡 Response status:", response.status);

        if (!response.ok) {
          const errorText = await response.text();
          console.error(
            `❌ HTTP error! Status: ${response.status}, Response: ${errorText}`
          );
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("✅ Fetched Evaluation Data:", data);

        if (!data || !Array.isArray(data)) {
          console.error("❌ Unexpected data format:", data);
          setError("Invalid response format.");
          setLoading(false);
          return;
        }

        // ✅ Extract and format improvement actions & scores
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

        console.log("✅ Mapped Evaluation Data:", mappedData);
        setEvaluationData(mappedData);
      } catch (error) {
        console.error("❌ Error fetching evaluation data:", error);
        setError("Failed to fetch evaluation data.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluationData();
  }, [companyId, reportId]);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  const downloadSummaryPDF = () => {
    // Show the loading indicator when starting PDF generation
    setPdfGenerating(true);
    
    setTimeout(() => {
      try {
        const doc = new jsPDF();
        
        // Add logo
        const logo = '/image/pdf_heading.jpg'; 
        doc.addImage(logo, 'JPEG', 20, 10, 120, 30); 
        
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
        
        evaluationData.forEach((item, index) => {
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
          if (index < evaluationData.length - 1) {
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
        // Hide the loader after PDF is generated or on error
        setPdfGenerating(false);
      }
    }, 500); // Small delay to ensure loader is visible for at least a moment
  };

  return (
    <>
      {/* Show loader for data fetching or PDF generation */}
      {(loading || pdfGenerating) && <Loader />}

      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {user?.username || "Guest"}
            </button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/DashboardPage">
                Dashboard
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

      {/* Page Header */}
      <div className="summary-container">
        <div className="summary-header">
          <div
            className="back-arr"
            data-testid="back-button"
            onClick={() => navigate("/DashboardPage")}
          >
            <FaArrowLeft />
          </div>
          <h2>Summary</h2>
          <button 
            className="download-summary" 
            onClick={downloadSummaryPDF}
            disabled={pdfGenerating}
          >
            {pdfGenerating ? "Generating PDF..." : "Download Summary"}
          </button>

          <button
            className="view-graph"
            onClick={() => navigate(`/UserGraphSummary/${reportId}`)}
          >
            View Graph
          </button>
        </div>

        {/* Content Area - Using loading state to control display */}
        {!loading && error && (
          <p className="error-text">{error}</p>
        )}
        
        {!loading && !error && evaluationData.length === 0 && (
          <p className="no-data-text">⚠️ No reports available.</p>
        )}
        
        {!loading && !error && evaluationData.length > 0 && (
          <table className="summary-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Improvement Details</th>
                <th>Total Score</th>
              </tr>
            </thead>
            <tbody>
              {evaluationData.map((row, index) => (
                <tr key={index}>
                  <td>{row.category}</td>
                  <td>
                    {row.improvementActions ? (
                      <Link
                        to={`/ClientImprovementDetail/${encodeURIComponent(
                          row.category.replace(/&/g, "and")
                        )}`}
                        state={{ improvementActions: row.improvementActions }}
                        className="view-link"
                      >
                        See Improvement Actions
                      </Link>
                    ) : (
                      "No Improvement Available"
                    )}
                  </td>
                  <td>{row.totalScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default ClientSummaryPage;