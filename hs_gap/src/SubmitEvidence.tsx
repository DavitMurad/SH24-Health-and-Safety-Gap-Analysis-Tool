import React, { useState, useEffect, DragEvent, ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./css/SubmitEvidence.css";

const SubmitEvidence: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { categoryId = "", pointId = "", clientId = "" } =
        (location.state as {
            categoryId: string;
            pointId: string;
            clientId: string;
        }) || {};

    const [adminComment, setAdminComment] = useState<string>("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [existingFile, setExistingFile] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvidence = async () => {
        const token = sessionStorage.getItem("token");
        if (!token || !clientId || !categoryId || !pointId) {
            console.log("Missing required data for fetching evidence");
            return;
        }

        const url = `http://localhost:8080/api/evidence/point/${pointId}`;
        console.log(`🔹 Fetching latest evidence from: ${url}`);

        try {
            const response = await fetch(url, {
                method: "GET",
                headers: { 
                    Authorization: `Bearer ${token}`, 
                    "Content-Type": "application/json" 
                },
            });

            if (!response.ok) {
                if (response.status === 403) {
                    console.error("❌ 403 Forbidden: Ensure user is an ADMIN and backend allows access.");
                    throw new Error("Access forbidden. Please check your permissions or try logging in again.");
                }
                if (response.status === 404) {
                    console.log("⚠️ No previous evidence found.");
                    return;
                }
                throw new Error(`Failed to fetch evidence: ${response.status}`);
            }

            const data = await response.json();
            console.log("✅ Latest submitted evidence found:", data);
            
            setAdminComment(data.adminComment || ""); // ✅ Updated to use a single object
            setExistingFile(data.evidenceFileUrl || null);
            
        } catch (error) {
            console.error("❌ Error fetching evidence:", error.message);
        }
    };

    fetchEvidence();
}, [clientId, categoryId, pointId]);
    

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

    // Handle submission
    const handleSubmit = async () => {
        if (!clientId || !categoryId || !pointId) {
            alert("❌ Missing required IDs.");
            return;
        }
    
        if (!adminComment.trim() && !selectedFile) {
            alert("❌ Please provide either a comment or upload a file before submitting.");
            return;
        }
    
        const formData = new FormData();
        formData.append("clientId", clientId);
        formData.append("categoryId", categoryId);
        formData.append("pointId", pointId);
        formData.append("adminComment", adminComment);
    
        if (selectedFile) {
            formData.append("file", selectedFile);
        } else {
            formData.append("file", new Blob()); 
        }
    
        const token = sessionStorage.getItem("token");
        if (!token) {
            alert("❌ No authentication token found. Please log in.");
            return;
        }
    
        try {
            const response = await fetch("http://localhost:8080/api/evidence/submit", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`, // ✅ Include token
                    // ❌ DO NOT manually set Content-Type, let FormData handle it
                },
                body: formData,
            });
    
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
            }
    
            console.log("✅ Evidence submission result:", await response.text());
            alert("✅ Evidence submitted successfully!");
            navigate(-1);
        } catch (error) {
            console.error("❌ Error submitting evidence:", error);
            alert(`Failed to submit evidence. ${error.message}`);
        }
    };
    

    return (
        <div className="submit-evidence-container">
            <h2 className="submit-evidence-title">
                Submit Evidence - {categoryId}{" "}
                {pointId && `(Evaluation Point ${pointId})`}
            </h2>

            {/* Back Button */}
            <button onClick={() => navigate(-1)} className="back-button">
                Back
            </button>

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
                />
            </div>

            {/* Drag & Drop File Upload */}
            <div
                className="drag-drop-container"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <p>Drag &amp; drop a file here</p>
                <p>or</p>
                <input
                    type="file"
                    onChange={handleFileInputChange}
                    className="file-input"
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
                        <a href={existingFile} target="_blank" rel="noopener noreferrer">
                            {existingFile.split("/").pop()}
                        </a>
                    </div>
                </div>
            )}

            {/* Submit Evidence Button */}
            <button onClick={handleSubmit} className="submit-evidence-button">
                Submit
            </button>
        </div>
    );
};

export default SubmitEvidence;
