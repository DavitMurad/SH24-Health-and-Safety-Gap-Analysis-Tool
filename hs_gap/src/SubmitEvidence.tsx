import React, { useState, DragEvent, ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./css/SubmitEvidence.css";

const SubmitEvidence: React.FC = () => {
    // Access the state passed via Link from EvaluationTable
    const location = useLocation();
    const navigate = useNavigate();
    const { categoryId = "", pointId = "", clientId = "" } =
        (location.state as {
            categoryId: string;
            pointId: string;
            clientId: string;
        }) || {};

    // State for text evidence input
    const [textEvidence, setTextEvidence] = useState<string>("");
    // State for files selected via drag-and-drop or file input
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    // Handle changes in text area
    const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setTextEvidence(e.target.value);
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
        const droppedFiles = Array.from(e.dataTransfer.files);
        setSelectedFiles((prevFiles) => [...prevFiles, ...droppedFiles]);
    };

    // Handle file selection via file input
    const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setSelectedFiles((prevFiles) => [...prevFiles, ...newFiles]);
        }
    };

    // Remove a file at a specific index from the selected files list
    const handleRemoveFile = (index: number) => {
        setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    };

    // Handle submission (replace this with real API logic if needed)
    const handleSubmit = async () => {
      console.log("Submitting Evidence For:");
      console.log("Category ID:", categoryId);
      console.log("Point ID:", pointId);
      console.log("Client ID:", clientId);
      console.log("Text Evidence:", textEvidence);
      console.log("Files:", selectedFiles);
  
      if (!clientId || !categoryId || !pointId) {
          alert("Missing required IDs.");
          return;
      }
  
      const formData = new FormData();
      formData.append("clientId", clientId);
      formData.append("categoryId", categoryId);
      formData.append("pointId", pointId);
      formData.append("adminComment", textEvidence);
  
      selectedFiles.forEach((file) => {
          formData.append("evidenceFiles", file);
      });
  
      try {
          const response = await fetch(
              "http://localhost:8080/api/evaluation/submit-evidence-by",
              {
                  method: "POST",
                  body: formData,
              }
          );
  
          if (!response.ok) {
              const errorText = await response.text(); // Read the response text for debugging
              throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
          }
  
          const result = await response.json();
          console.log("Evidence submission result:", result);
          alert("Evidence submitted successfully!");
          navigate(-1);
      } catch (error) {
          console.error("Error submitting evidence:", error);
          alert(`Failed to submit evidence. ${error.message}`);
      }
  };
  

    return (
        <div className="submit-evidence-container">
            <h2 className="submit-evidence-title">
                Submit Evidence - {categoryId}{" "}
                {pointId && `(Evaluation Point ${pointId})`}
            </h2>

            {/* Back Button to navigate to previous page */}
            <button onClick={() => navigate(-1)} className="back-button">
                Back
            </button>

            {/* Text Evidence Input */}
            <div className="text-evidence-section">
                <label htmlFor="textEvidence" className="text-evidence-label">
                    Enter text evidence
                </label>
                <textarea
                    id="textEvidence"
                    className="text-evidence-textarea"
                    value={textEvidence}
                    onChange={handleTextChange}
                    placeholder="Type your evidence here..."
                />
            </div>

            {/* Drag & Drop File Upload */}
            <div
                className="drag-drop-container"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <p>Drag &amp; drop supporting files here</p>
                <p>or</p>
                <input
                    type="file"
                    multiple
                    onChange={handleFileInputChange}
                    className="file-input"
                />
            </div>

            {/* Display selected files with delete option */}
            <div className="file-list-container">
                <p className="file-list-header">Files Selected:</p>
                {selectedFiles.map((file, index) => (
                    <div key={index} className="file-item">
                        <span>{file.name}</span>
                        <button
                            onClick={() => handleRemoveFile(index)}
                            className="remove-file-btn"
                            title="Remove file"
                        >
                            &times;
                        </button>
                    </div>
                ))}
            </div>

            {/* Submit Evidence Button */}
            <button onClick={handleSubmit} className="submit-evidence-button">
                Submit
            </button>
        </div>
    );
};

export default SubmitEvidence;
