// src/config/api.ts
export const API_BASE_URL = 'https://hs-gap-spring.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io';

// Helper function to build full API URLs
export const buildApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};

// Common API endpoints
export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  // Add other endpoints here as needed
};