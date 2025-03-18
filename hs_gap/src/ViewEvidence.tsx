// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import "./css/ViewEvidence.css";

// interface EvidenceFile {
//   name: string;
//   url: string;
// }

// const formatCategoryName = (categoryName: string) => {
//   // Ensure "H&S" is removed and replace "&" with "and" unless it appears in the correct format
//   return categoryName
//     .replace(/^h&s/i, '')  // Remove "H&S" (case-insensitive)
//     .replace(/&/g, ' & ')  // Replace "&" with " & " to make it readable (with spaces around)
//     .replace(/\s+/g, ' ')   // Ensure spaces between words
//     .replace(/[^\w\s&]+/g, '') // Remove special characters except for "&"
//     .toLowerCase()         // Convert to lowercase
//     .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
// };

// const ViewEvidence: React.FC = () => {
//   const { categoryName, evaluationPointId } = useParams(); // Extract from URL
//   const navigate = useNavigate();

//   // Clean the categoryName to ensure correct format
//   const cleanedCategoryName = categoryName ? decodeURIComponent(categoryName) : '';
//   const formattedCategoryName = formatCategoryName(cleanedCategoryName); // Make the category name readable

//   // State to hold the fetched evidence
//   const [evidence, setEvidence] = useState<{ text: string; files: EvidenceFile[] }>({
//     text: "",
//     files: [],
//   });

//   // Simulate fetching evidence from a server or local state
//   useEffect(() => {
//     const fetchedEvidence = {
//       text: "Sample text evidence for evaluation point...",
//       files: [
//         { name: "Document1.pdf", url: "/path/to/document1.pdf" },
//         { name: "Image2.jpg", url: "/path/to/image2.jpg" },
//       ],
//     };
//     setEvidence(fetchedEvidence);
//   }, []);

//   // Handle file download
//   const handleFileDownload = (url: string) => {
//     window.open(url, "_blank");
//   };

//   return (
//     <div className="view-evidence-container">
//       <h2 className="view-evidence-title">
//         View Evidence - {formattedCategoryName}{" "}
//         {evaluationPointId && `(Evaluation Point ${evaluationPointId})`}
//       </h2>

//       {/* Back Button to navigate to previous page */}
//       <button onClick={() => navigate(-1)} className="back-button">
//         Back
//       </button>

//       {/* Display Text Evidence */}
//       <div className="text-evidence-section">
//         <label className="text-evidence-label">Text Evidence:</label>
//         <p className="text-evidence">{evidence.text}</p>
//       </div>

//       {/* Display Files */}
//       <div className="file-list-container">
//         <p className="file-list-header">Files:</p>
//         {evidence.files.length === 0 ? (
//           <p>No files available.</p>
//         ) : (
//           evidence.files.map((file, index) => (
//             <div key={index} className="file-item">
//               <span>{file.name}</span>
//               <button
//                 onClick={() => handleFileDownload(file.url)}
//                 className="download-file-btn"
//                 title="Download file"
//               >
//                 Download
//               </button>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ViewEvidence;
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
  const { categoryName, evaluationPointId } = useParams();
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
    if (!user?.companyId) {
      setError("No Company ID found. Please log in.");
      navigate("/login");
      return;
    }

    const fetchEvidence = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
          `http://localhost:8080/api/evidence/point/${user.companyId}/${evaluationPointId}`,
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

        const data: EvidenceFile[] = await response.json();

        // ✅ Process files safely
        // In your ViewEvidence component's data processing:
        const processedData = data.map((item) => {
          let fileName = "";

          if (item.evidenceFileUrl) {
            const urlParts = item.evidenceFileUrl.split("/");
            const filenameFromUrl = urlParts[urlParts.length - 1];

            // Split filename into parts after first underscore (if exists)
            const splitParts = filenameFromUrl.split("_");

            // Use original filename if no underscore exists
            fileName =
              splitParts.length > 1
                ? splitParts.slice(1).join("_")
                : filenameFromUrl;

            // Final fallback
            fileName = fileName || "Unknown file";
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
  }, [evaluationPointId, user, navigate]);

  // Handle file download
  // Ensure the correct API call for downloading files
  const handleFileDownload = (fileUrl: string) => {
    if (!fileUrl) {
      console.error("❌ No file URL provided.");
      return;
    }

    // Extract the file name from the stored file URL
    const fileName = fileUrl.split("/").pop(); // Get the actual filename

    if (!fileName) {
      console.error("❌ Invalid file URL:", fileUrl);
      return;
    }

    // Correct API call to your backend download endpoint
    const downloadUrl = `http://localhost:8080/api/evidence/download/${fileName}`;

    console.log("📥 Downloading file from:", downloadUrl);

    // Create an anchor tag programmatically to trigger the download
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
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
          {evidence.length > 0 && evidence[evidence.length - 1].adminComment ? (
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
              file.fileName ? ( // ✅ Ensure fileName exists before rendering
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
  );
};

export default ViewEvidence;
