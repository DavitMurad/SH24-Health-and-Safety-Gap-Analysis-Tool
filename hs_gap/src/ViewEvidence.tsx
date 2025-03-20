import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./css/ViewEvidence.css";
import "./css/Dropdown.css"; // Import shared dropdown styles
import Navbar from "./Component/Navbar";
import Loader from "./Component/Loader"; // Import the Loader component
import { API_BASE_URL } from "./data/url";

interface EvidenceFile {
  evidenceId: number;
  adminComment: string;
  evidenceFileUrl: string;
  submittedAt: string;
  fileName?: string; // Stores extracted file name
}

const formatCategoryName = (categoryName: string) => {
  return categoryName
    .replace(/^h&s/i, "")
    .replace(/-/g, " ")
    .replace(/&/g, " & ")
    .replace(/\s+/g, " ")
    .replace(/[^\w\s&]+/g, "")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const ViewEvidence: React.FC = () => {
  const { categoryName, evaluationPointId, reportId } = useParams();
  const navigate = useNavigate();
  const [evidence, setEvidence] = useState<EvidenceFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get stored user session
  const [user, setUser] = useState<{
    username: string;
    companyId: number;
  } | null>(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const formattedCategoryName = categoryName
    ? formatCategoryName(decodeURIComponent(categoryName))
    : "";

  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    if (!reportId || reportId === "undefined") {
      console.error("❌ Missing reportId in URL.");
      setError("No report ID found.");
      setLoading(false);
      return;
    }
    if (!user?.companyId) {
      setError("No Company ID found. Please log in.");
      navigate("/login");
      return;
    }

    const fetchEvidence = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
          `${API_BASE_URL}/api/evidence/point/${user.companyId}/${evaluationPointId}/${reportId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("🔍 API Response:", data); // Log the actual response

        if (!Array.isArray(data)) {
          throw new Error("Expected an array but received something else");
        }

        const processedData = data.map((item) => {
          let fileName = "";
          if (item.evidenceFileUrl) {
            const urlParts = item.evidenceFileUrl.split("/");
            fileName = urlParts[urlParts.length - 1] || "Unknown file";

            // ✅ If filename has an underscore, remove the prefix before displaying
            if (fileName.includes("_")) {
              const splitFileName = fileName.split("_");
              if (splitFileName.length > 1) {
                fileName = splitFileName.slice(1).join("_"); // ✅ Remove first part (prefix)
              }
            }
          }
          return { ...item, fileName };
        });

        setEvidence(processedData);
        setLoading(false);
      } catch (error: any) {
        console.error("❌ Error fetching evidence:", error.message);
        setError("Failed to fetch evidence.");
        setLoading(false);
      }
    };

    fetchEvidence();
  }, [evaluationPointId, reportId, user, navigate]);

  // Handle file download
  const handleFileDownload = (fileUrl: string) => {
    if (!fileUrl) {
      console.error("❌ No file URL provided.");
      return;
    }

    const fileName = fileUrl.split("/").pop();
    if (!fileName) {
      console.error("❌ Invalid file URL:", fileUrl);
      return;
    }

    const downloadUrl = `${API_BASE_URL}/api/evidence/download/${fileName}`;

    console.log("📥 Downloading file from:", downloadUrl);

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Navbar with dropdown */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">{user?.username || "User"}</button>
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

      {/* Show loader when data is loading */}
      {loading && <Loader />}

      {/* Display error message if there's an error */}
      {error && !loading && (
        <div className="error-container">
          <div className="error-message">{error}</div>
          <button onClick={() => navigate(-1)} className="back-button">
            Back
          </button>
        </div>
      )}

      {/* Only render content when not loading and no errors */}
      {!loading && !error && (
        <div className="view-evidence-container">
          <h2 className="view-evidence-title">
            View Evidence - {formattedCategoryName} (Evaluation Point{" "}
            {evaluationPointId})
          </h2>

          {/* Back Button */}
          <div className="back-button-container">
            <button onClick={() => navigate(-1)} className="back-button">
              Back
            </button>
          </div>

          {/* Text Evidence Section */}
          <div className="text-evidence-section">
            <h3 className="section-header">Text Evidence:</h3>
            <div className="text-evidence-content">
              {evidence.length > 0 &&
              evidence[evidence.length - 1].adminComment ? (
                <p>{evidence[evidence.length - 1].adminComment}</p>
              ) : (
                <p>No text evidence available.</p>
              )}
            </div>
          </div>

          <div className="files-section">
            <h3 className="section-header">Files:</h3>
            {evidence.some((file) => file.fileName) ? ( // ✅ Only show if at least one file exists
              <div className="files-list">
                {evidence.map((file, index) =>
                  file.fileName ? (
                    <div key={file.evidenceId || index} className="file-item">
                      <span className="file-name">{file.fileName}</span>
                      <button
                        onClick={() => handleFileDownload(file.evidenceFileUrl)}
                        className="download-button"
                      >
                        Download
                      </button>
                    </div>
                  ) : null
                )}
              </div>
            ) : (
              <p>No files available.</p> // ✅ Only show this if no files exist
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ViewEvidence;
