import React, { useState, useEffect, DragEvent, ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./css/SubmitEvidence.css";


const SubmitEvidence: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { categoryId = "", pointId = "", companyId = "", reportId = "" } =
    (location.state as {
        categoryId: string;
        pointId: string;
        companyId: string;
        reportId: string;  // ✅ Include reportId
    }) || {};

        console.log("🔍 Received Navigation State:", location.state);
        console.log("✅ Extracted companyId:", companyId);
        console.log("✅ Extracted categoryId:", categoryId);
        console.log("✅ Extracted pointId:", pointId);
        console.log("✅ Extracted reportId:", reportId); 

    const [adminComment, setAdminComment] = useState<string>("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [existingFile, setExistingFile] = useState<string | null>(null);

    useEffect(() => {
        if (!companyId || !categoryId || !pointId || !reportId) {
            console.error("❌ Missing required IDs in SubmitEvidence.");
            alert("❌ Missing required IDs. Please go back and try again.");
            return;
        }
        const fetchEvidence = async () => {
            const token = sessionStorage.getItem("token");
            if (!token || !companyId || !categoryId || !pointId || !reportId) {
                console.warn("⚠️ Missing required data for fetching evidence.");
                return;
            }
        
            const url = `http://localhost:8080/api/evidence/point/${companyId}/${pointId}/${reportId}`;
            console.log(`📡 Fetching latest evidence from: ${url}`);
        
            try {
                const response = await fetch(url, {
                    method: "GET",
                    headers: { 
                        Authorization: `Bearer ${token}`, 
                        "Content-Type": "application/json" 
                    },
                });
        
                if (response.status === 404) {
                    console.warn("⚠️ No previous evidence found.");
                    setExistingFile(null); 
                    return;
                }
        
                if (!response.ok) {
                    console.error(`❌ HTTP error ${response.status}:`, await response.text());
                    return;
                }
        
                const data = await response.json();
                console.log("✅ Evidence found:", data);
                
                // Add detailed logging of the evidence object structure
                if (Array.isArray(data) && data.length > 0) {
                    const latestEvidence = data[data.length - 1]; // Get most recent evidence
                    console.log("🔍 Latest evidence object keys:", Object.keys(latestEvidence));
                    console.log("🔍 Latest evidence object values:", latestEvidence);
                    
                    setAdminComment(latestEvidence.adminComment || "");
                    
                    // Check what property contains the file URL
                    if (latestEvidence.evidenceFileUrl) {
                        console.log("✅ Found evidenceFileUrl:", latestEvidence.evidenceFileUrl);
                        setExistingFile(latestEvidence.evidenceFileUrl);
                    } else if (latestEvidence.filePath) {
                        console.log("✅ Found filePath instead:", latestEvidence.filePath);
                        setExistingFile(latestEvidence.filePath);
                    } else {
                        console.warn("⚠️ No file URL found in evidence object");
                        setExistingFile(null);
                    }
                } else {
                    console.warn("⚠️ Evidence array was empty.");
                    setExistingFile(null);
                }
                
            } catch (error) {
                console.error("❌ Error fetching evidence:", error.message);
            }
        };

        fetchEvidence();
    }, [companyId, categoryId, pointId, reportId]); // ✅ Added reportId to dependencies

    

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
        console.log("✅ selectedFile:", selectedFile ? selectedFile.name : "No file selected");

        if (!companyId || !categoryId || !pointId || !reportId) {
            alert("❌ Missing required IDs.");
            return;
        }

        if (!adminComment.trim() && !selectedFile) {
            alert("❌ Please provide either a comment or upload a file before submitting.");
            return;
        }

        const formData = new FormData();
        formData.append("companyId", companyId);
        formData.append("categoryId", categoryId);
        formData.append("pointId", pointId);
        formData.append("reportId", reportId); // ✅ Send reportId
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
            <a
                href={`http://localhost:8080/api/evidence/download/${existingFile.split('/').pop()}`}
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
            <button onClick={handleSubmit} className="submit-evidence-button">
                Submit
            </button>
        </div>
    );
};

export default SubmitEvidence;
