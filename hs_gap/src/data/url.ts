import ResetPassword from "../ResetPassword";

// src/config/api.ts
export const API_BASE_URL = 'https://hs-gap-analysis-tool-backend.internal.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io';

// Helper function to build full API URLs
export const buildApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};

// Common API endpoints
export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  CATEGORIES: '/api/categories',
  SCORES: '/api/point/${user.id}/${companyId}/${reportId}/${category.id}/scores',
  SUBMIT: '/api/point/${user?.id}/${companyId}/${reportId}/${category.id}/submit',
  COMPANIES: '/api/companies',
  REPORT: '/api/companyreports/company/${company.id}/reportId',
  NEWREPORT: '/api/companyreports/newReport',
  CATDETAILS: '/api/categories/details/${companyId}',
  CLIENTREGISTER: '/api/client/register',
  CLIENTREJECTALL: '/api/client/rejected',
  CLIENTREJECT: '/api/client/reject/${clientId}',
  CLIENTREINSTATE: '/api/client/reinstate/${clientId}',
  CLIENTPERMREJECT: '/api/client/permanent-reject/${clientId}',
  CLIENTAPPLIED: '/api/client/applied',
  CLIENTAPPROVE: '/api/client/approve/${clientId}',
  UNIFIEDCATDETAILS: '/api/unified/categories-with-details/${user.companyId}',
  FORGOTPASSWORD: '/api/client/forgot-password',
  SUBMITIMPROVEMENT: '/api/improvement/submit',
  IMPROVEMENTPOINT: '/api/improvement/point/${companyId}/${selectedPointId}',
  SETUPPASSWORD: '/api/auth/setup-password',
  RESETPASSWORD: '/api/client/reset-password',
  POINTEVIDENCE: '/api/evidence/point/${companyId}/${pointId}',
  SUBMITEVIDENCE: '/api/evidence/submit',
  EVIDENCEEVAL: '/api/evidence/point/${user.companyId}/${evaluationPointId}',
  EVIDENCEDOWNLOAD: '/api/evidence/download/${fileName}',
  EVIDENCECAT: '/api/evidence/${companyId}/${categoryId}/${pointId}',
  IMPROVEMENTACTION: '/api/improvement/point/${user.companyId}/${evaluationPointId}',
  VERIFYEMAIL: '/api/client/verify-email?token=${token}',
  EVIDENCEFILE: 'api/${evidence.evidenceFileUrl}',
 // DOWNLOAD: '/api/evidence/download/${existingFile.split('/').pop()}',



  // Add other endpoints here as needed
};