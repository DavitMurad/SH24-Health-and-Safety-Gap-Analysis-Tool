import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "./Component/Loader"; // Import the Loader component
import "./css/ViewEvidence.css";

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

  const formattedCategoryName = categoryName
    ? formatCategoryName(decodeURIComponent(categoryName))
    : "";

  // Get stored user session
  const user = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null;

  useEffect(() => {
    if (!reportId || reportId === "undefined") {
      console.error("❌ Missing reportId in URL.");
      setError("No report ID found.");
      setLoading(false);
      return;
    }

    if (!user?.companyId) {
      setError("No Company ID found. Please log in.");
      setLoading(false);
      navigate("/login");
      return;
    }

    const fetchEvidence = async () => {
      setLoading(true);
      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
          `http://localhost:8080/api/evidence/point/${user.companyId}/${evaluationPointId}/${reportId}`,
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

    const downloadUrl = `http://localhost:8080/api/evidence/download/${fileName}`;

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
      {/* Show loader when data is loading */}
      {loading && <Loader />}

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

        {/* Error Message */}
        {!loading && error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Content area - only show when not loading and no errors */}
        {!loading && !error && (
          <>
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

            {/* Files Section */}
            <div className="files-section">
              <h3 className="section-header">Files:</h3>
              {evidence.some((file) => file.fileName) ? (
                <div className="files-list">
                  {evidence.map((file, index) =>
                    file.fileName ? (
                      <div key={file.evidenceId || index} className="file-item">
                        <span className="file-name">{file.fileName}</span>
                        <button
                          onClick={() =>
                            handleFileDownload(file.evidenceFileUrl)
                          }
                          className="download-button"
                        >
                          Download
                        </button>
                      </div>
                    ) : null
                  )}
                </div>
              ) : (
                <p>No files available.</p>
              )}
            </div>
          </>
        )}
      </div>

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

export default ViewEvidence;
