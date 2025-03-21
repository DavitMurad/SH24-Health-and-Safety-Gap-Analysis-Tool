import React, { useState, useEffect, DragEvent, ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "./Component/Loader";
import "./css/SubmitEvidence.css";
import { API_BASE_URL } from "./data/url";

const SubmitEvidence: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    categoryId = "",
    pointId = "",
    companyId = "",
    reportId = "",
    categoryName = "",
    pointTitle = "", // Add this to capture the point title/description
  } = (location.state as {
    categoryId: string;
    pointId: string;
    companyId: string;
    reportId: string;
    categoryName: string;
    pointTitle: string;
  }) || {};

  console.log("🔍 Received Navigation State:", location.state);
  console.log("✅ Extracted companyId:", companyId);
  console.log("✅ Extracted categoryId:", categoryId);
  console.log("✅ Extracted pointId:", pointId);
  console.log("✅ Extracted reportId:", reportId);
  console.log("✅ Extracted pointTitle:", pointTitle);

  const [adminComment, setAdminComment] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [existingFile, setExistingFile] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pointDescription, setPointDescription] = useState<string>(pointTitle || "");

  useEffect(() => {
    if (!companyId || !categoryId || !pointId || !reportId) {
      console.error("❌ Missing required IDs in SubmitEvidence.");
      setError("Missing required IDs. Please go back and try again.");
      setLoading(false);
      return;
    }
    
    // If we don't have a point title, try to fetch it
    if (!pointDescription) {
      fetchPointDetails();
    }
    
    fetchEvidence();
  }, [companyId, categoryId, pointId, reportId]);

  // Function to fetch point details if not provided
  const fetchPointDetails = async () => {
    const token = sessionStorage.getItem("token");
    if (!token || !pointId) return;

    try {
      const url = `${API_BASE_URL}/api/point/${pointId}`;
      console.log(`📡 Fetching point details from: ${url}`);
      
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch point details: ${response.status}`);
      }

      const pointData = await response.json();
      console.log("✅ Retrieved point data:", pointData);
      
      if (pointData && pointData.title) {
        setPointDescription(pointData.title);
      }
    } catch (error) {
      console.error("❌ Error fetching point details:", error);
      // If we can't fetch the description, use pointId as fallback
      setPointDescription(`Evaluation Point ${pointId}`);
    }
  };

  const fetchEvidence = async () => {
    setLoading(true);
    const token = sessionStorage.getItem("token");
    if (!token || !companyId || !categoryId || !pointId || !reportId) {
      console.warn("⚠️ Missing required data for fetching evidence.");
      setLoading(false);
      return;
    }

    const url = `${API_BASE_URL}/api/evidence/point/${companyId}/${pointId}/${reportId}`;
    console.log(`📡 Fetching latest evidence from: ${url}`);

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 404) {
        console.warn("⚠️ No previous evidence found.");
        setExistingFile(null);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        console.error(
          `❌ HTTP error ${response.status}:`,
          await response.text()
        );
        setLoading(false);
        return;
      }

      const data = await response.json();
      console.log("✅ Evidence found:", data);

      if (Array.isArray(data) && data.length > 0) {
        const latestEvidence = data[data.length - 1]; // Get most recent evidence
        setAdminComment(latestEvidence.adminComment || "");
        setExistingFile(latestEvidence.evidenceFileUrl || null);
      } else {
        console.warn("⚠️ Evidence array was empty.");
        setExistingFile(null);
      }
    } catch (error) {
      console.error("❌ Error fetching evidence:", error.message);
      setError("Failed to fetch existing evidence.");
    } finally {
      setLoading(false);
    }
  };

  // Handle changes in text area
  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setAdminComment(e.target.value);
  };

  // Prevent default behavior during drag over events
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // Handle file drops from drag and drop
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  // Handle file selection via file input
  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Remove a newly selected file (not from existing evidence)
  const handleRemoveFile = () => {
    setSelectedFile(null);
  };
  
  const handleSubmit = async () => {
    console.log("🧐 Submitting Evidence...");
    console.log("✅ companyId:", companyId);
    console.log("✅ categoryId:", categoryId);
    console.log("✅ pointId:", pointId);
    console.log("✅ reportId:", reportId);
    console.log("✅ adminComment:", adminComment);
    console.log(
      "✅ selectedFile:",
      selectedFile ? selectedFile.name : "No file selected"
    );

    if (!companyId || !categoryId || !pointId || !reportId) {
      setError("Missing required IDs.");
      return;
    }

    if (!adminComment.trim() && !selectedFile) {
      setError("Please provide either a comment or upload a file before submitting.");
      return;
    }

    // Set submitting state to true to show loader
    setSubmitting(true);
    setError(null);

    const formData = new FormData();
    formData.append("companyId", companyId);
    formData.append("categoryId", categoryId);
    formData.append("pointId", pointId);
    formData.append("reportId", reportId);
    formData.append("adminComment", adminComment);

    if (selectedFile) {
      formData.append("file", selectedFile);
    } else {
      formData.append("file", new Blob());
    }

    const token = sessionStorage.getItem("token");
    if (!token) {
      setError("No authentication token found. Please log in.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/evidence/submit`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status} - ${errorText}`
        );
      }

      console.log("✅ Evidence submission result:", await response.text());
      // Show success message and navigate back
      alert("✅ Evidence submitted successfully!");
      navigate(-1);
    } catch (error) {
      console.error("❌ Error submitting evidence:", error);
      setError(`Failed to submit evidence. ${error.message}`);
      setSubmitting(false);
    }
  };
  
  return (
    <>
      {/* Show loader when fetching or submitting data */}
      {(loading || submitting) && <Loader />}

      <div className="submit-evidence-container">
        {/* Use H3 for the point description - no longer showing IDs */}
        <h2 className="submit-evidence-title">
          Submit Evidence for <u>{categoryName || "Category"}</u>
        </h2>
        <h3 className="submit-evidence-description">
          {pointDescription || "Loading point details..."}
        </h3>

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="back-button"
          disabled={loading || submitting}
        >
          Back
        </button>

        {/* Error Message Display */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Main content area - only show when not loading */}
        {!loading && (
          <>
            {/* Text Evidence Input */}
            <div className="text-evidence-section">
              <label htmlFor="adminComment" className="text-evidence-label">
                Enter admin comment
              </label>
              <textarea
                id="adminComment"
                className="text-evidence-textarea"
                value={adminComment}
                onChange={handleTextChange}
                placeholder="Type your admin comment here..."
                disabled={submitting}
              />
            </div>

            {/* Drag & Drop File Upload */}
            <div
              className={`drag-drop-container ${submitting ? 'disabled' : ''}`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <p>Drag &amp; drop a file here</p>
              <p>or</p>
              <input
                type="file"
                onChange={handleFileInputChange}
                className="file-input"
                disabled={submitting}
              />
            </div>

            {/* Display newly selected file */}
            {selectedFile && (
              <div className="file-list-container">
                <p className="file-list-header">Newly Selected File:</p>
                <div className="file-item">
                  <span>{selectedFile.name}</span>
                  <button
                    onClick={handleRemoveFile}
                    className="remove-file-btn"
                    title="Remove file"
                    disabled={submitting}
                  >
                    &times;
                  </button>
                </div>
              </div>
            )}

            {/* Display previously submitted file with a download link */}
            {existingFile && (
              <div className="file-list-container">
                <p className="file-list-header">Previously Submitted File:</p>
                <div className="file-item">
                  <a
                    href={`${API_BASE_URL}/api/evidence/download/${existingFile
                      .split("/")
                      .pop()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="file-download-link"
                  >
                    {existingFile.split("/").pop()}
                  </a>
                </div>
              </div>
            )}

            {/* Submit Evidence Button */}
            <button 
              onClick={handleSubmit} 
              className="submit-evidence-button"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </>
        )}
      </div>

      {/* Add CSS for styling */}
      <style>
        {`
          .submit-evidence-title {
            margin-bottom: 5px;
          }
          
          .submit-evidence-description {
            margin-top: 0;
            margin-bottom: 20px;
            color: #555;
            font-weight: normal;
          }
          
          .error-message {
            background-color: #ffebee;
            border: 1px solid #f44336;
            color: #d32f2f;
            padding: 15px;
            border-radius: 4px;
            margin: 20px 0;
            text-align: center;
          }
          
          .disabled {
            opacity: 0.6;
            pointer-events: none;
          }
        `}
      </style>
    </>
  );
};

export default SubmitEvidence;