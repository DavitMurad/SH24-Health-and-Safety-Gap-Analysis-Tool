import React, { useEffect, useState } from "react";
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from '../data/url';

interface EvidenceBy {
  id: number;
  adminComment: string;
  evidenceFileUrl: string | null;
  submittedAt: string;
}

interface ViewEvidenceProps {
  clientId: number;
  categoryId: number;
  pointId: number;
  companyId: number
}

const ViewEvidence: React.FC<ViewEvidenceProps> = ({ companyId, categoryId, pointId }) => {
  const [evidenceList, setEvidenceList] = useState<EvidenceBy[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvidence = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/evidence/${companyId}/${categoryId}/${pointId}`);
  
        if (!response.ok) throw new Error("Failed to fetch evidence.");
  
        const data = await response.json();
        setEvidenceList(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };
  
    fetchEvidence();
  }, [companyId, categoryId, pointId]);

  if (loading) return <p>Loading evidence...</p>;
  if (error) return <p>Error: {error}</p>;
  if (evidenceList.length === 0) return <p>No evidence submitted.</p>;

  return (
    <div className="evidence-container">
      <h3>Submitted Evidence</h3>
      <ul>
        {evidenceList.map((evidence) => (
          <li key={evidence.id} className="evidence-item">
            <p><strong>Admin Comment:</strong> {evidence.adminComment}</p>
            <p><strong>Submitted At:</strong> {new Date(evidence.submittedAt).toLocaleString()}</p>
            {evidence.evidenceFileUrl && (
              <p>
                <strong>File:</strong> 
                <a href={`${API_BASE_URL}/api/${evidence.evidenceFileUrl}`} target="_blank" rel="noopener noreferrer">
                  View File
                </a>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewEvidence;
