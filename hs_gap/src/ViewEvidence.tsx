import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./css/ViewEvidence.css";

interface EvidenceFile {
  name: string;
  url: string;
}

const formatCategoryName = (categoryName: string) => {
  // Ensure "H&S" is removed and replace "&" with "and" unless it appears in the correct format
  return categoryName
    .replace(/^h&s/i, '')  // Remove "H&S" (case-insensitive)
    .replace(/&/g, ' & ')  // Replace "&" with " & " to make it readable (with spaces around)
    .replace(/\s+/g, ' ')   // Ensure spaces between words
    .replace(/[^\w\s&]+/g, '') // Remove special characters except for "&"
    .toLowerCase()         // Convert to lowercase
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
};

const ViewEvidence: React.FC = () => {
  const { categoryName, evaluationPointId } = useParams(); // Extract from URL
  const navigate = useNavigate();

  // Clean the categoryName to ensure correct format
  const cleanedCategoryName = categoryName ? decodeURIComponent(categoryName) : '';
  const formattedCategoryName = formatCategoryName(cleanedCategoryName); // Make the category name readable

  // State to hold the fetched evidence
  const [evidence, setEvidence] = useState<{ text: string; files: EvidenceFile[] }>({
    text: "",
    files: [],
  });

  // Simulate fetching evidence from a server or local state
  useEffect(() => {
    const fetchedEvidence = {
      text: "Sample text evidence for evaluation point...",
      files: [
        { name: "Document1.pdf", url: "/path/to/document1.pdf" },
        { name: "Image2.jpg", url: "/path/to/image2.jpg" },
      ],
    };
    setEvidence(fetchedEvidence);
  }, []);

  // Handle file download
  const handleFileDownload = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="view-evidence-container">
      <h2 className="view-evidence-title">
        View Evidence - {formattedCategoryName}{" "}
        {evaluationPointId && `(Evaluation Point ${evaluationPointId})`}
      </h2>

      {/* Back Button to navigate to previous page */}
      <button onClick={() => navigate(-1)} className="back-button">
        Back
      </button>

      {/* Display Text Evidence */}
      <div className="text-evidence-section">
        <label className="text-evidence-label">Text Evidence:</label>
        <p className="text-evidence">{evidence.text}</p>
      </div>

      {/* Display Files */}
      <div className="file-list-container">
        <p className="file-list-header">Files:</p>
        {evidence.files.length === 0 ? (
          <p>No files available.</p>
        ) : (
          evidence.files.map((file, index) => (
            <div key={index} className="file-item">
              <span>{file.name}</span>
              <button
                onClick={() => handleFileDownload(file.url)}
                className="download-file-btn"
                title="Download file"
              >
                Download
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewEvidence;
