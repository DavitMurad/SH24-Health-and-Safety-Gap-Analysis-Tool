# API Full Documentation

## Authentication
### **Login API**
- **Endpoint:** `POST /api/login`
- **Request:** 
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
- **Response:** 
  ```json
  {
    "id": 1,
    "username": "John Doe",
    "role": "ADMIN",
    "companyId": null,
    "token": "eyJhbGciOiJIUz..."
  }
- **Authentication:** N/A

### **Logout API**
- **Endpoint:** `POST /api/logout`
- **Request:** `None`
- **Response:** `{ "status": "success" }`
- **Authentication:** Requires Bearer Token

### **Forgot Password API**
- **Endpoint:** `POST /api/client/forgot-password`
- **Request:** 
  ```json
  {
    "email": "user@example.com"
  }
- **Response:** 
  ```json
  {
    "message": "A password reset link has been sent to your email."
  }
- **Authentication:** N/A

### **Setup New Password**
- **Endpoint:** `POST /api/auth/setup-password`
- **Request:** 
  ```json
  {
    "email": "user@example.com",
    "password": "NewStrongPassword123!",
    "token": "reset-token-here"
  }
- **Response:** 
  ```json
  {
    "status": "success",
    "message": "Password has been successfully reset."
  }
- **Authentication:** N/A

### **Reset Password with Token**
- **Endpoint:** `POST /api/client/reset-password`
- **Request:** 
  ```json
  {
    "token": "reset-token-from-email",
    "password": "NewStrongPassword123!"
  }
- **Response:** 
  ```json
  {
    "status": "success",
    "message": "Password reset successfully."
  }
- **Authentication:** N/A

## Users
### **Get User Session Information**
- **Endpoint:** `GET /api/auth/session`
- **Request:** `None`
- **Response:**  
  ```json
  {
    "isLoggedIn": true,
    "role": "CLIENT"
  }
- **Authentication:** Requires Bearer Token

## Categories & Reports
### **Fetch Categories**
- **Endpoint:** `GET /api/categories`
- **Request:** `None`
- **Response:**  
  ```json
  [
    { "id": 1, "categoryName": "Workplace Safety", "slug": "workplace-safety" }
  ]
- **Authentication:** Requires Bearer Token

### **Fetch Company Reports**
- **Endpoint:** `GET /api/companyreports/company/{companyId}/reportId`
- **Request:** `None`
- **Response:**  
  ```json
  { "reportId": 101 }
- **Authentication:** Requires Bearer Token

### **Create New Report for a Company**
- **Endpoint:** `POST /api/companyreports/newReport`
- **Request:** 
  ```json
  { "cid": 1, "user": 5 }
- **Response:**  
  ```json
  { "company": { "id": 1 }, "report": { "id": 101 } }
- **Authentication:** Requires Bearer Token

### **Get Category Improvement Details**
- **Endpoint:** `GET /api/improvements/{categoryName}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
        "pointId": "1.1",
        "pointTitle": "Valid written health and safety policy",
        "description": "Review policies annually"
    }
  ]
- **Authentication:** Requires Bearer Token

### **Get Category Page Data**
- **Endpoint:** `GET /api/unified/categories-with-details/{companyId}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
        "categoryId": 3,
        "categoryName": "Fire Safety",
        "points": [
        {
            "pointId": 12,
            "title": "Fire exits are clear",
            "overallPointScore": 5,
            "evidence": ["Photo 1", "Photo 2"],
            "improvementActions": ["Install new signs"]
        }
        ]
    }
  ]
- **Authentication:** Requires Bearer Token

## Score Evaluation
### **Fetch Scores**
- **Endpoint:** `GET /api/point/{userId}/{companyId}/{reportId}/{categoryId}/scores`
- **Request:** `None`
- **Response:**  
  ```json
  {
    "1": 5,
    "2": 3
  }
- **Authentication:** Requires Bearer Token

### **Submit Scores**
- **Endpoint:** `POST /api/point/{userId}/{companyId}/{reportId}/{categoryId}/submit`
- **Request:** 
  ```json
  {
    "1": 5,
    "2": 3
  }
- **Response:**  
  ```json
  { "status": "success", "message": "Scores submitted successfully" }
- **Authentication:** Requires Bearer Token

## Summary Data
### **Fetch Summary Data**
- **Endpoint:** `GET /api/categories/details/{companyId}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
        "categoryName": "H&S Policy",
        "scores": { "exceptional": 10, "good": 8, "basic": 6 },
        "totalScore": 30
    }
  ]
- **Authentication:** Requires Bearer Token

### **Fetch Summary Data For a Year**
- **Endpoint:** `GET /api/summary/{year}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
        "id": 1,
        "element": "Policy",
        "score": "25/50"
    },
    {
        "id": 2,
        "element": "Management",
        "score": "28/50"
    }
  ]
- **Authentication:** Requires Bearer Token

## Client & Applications
### **Register a Client**
- **Endpoint:** `POST /api/client/register`
- **Request:**  
  ```json
  {
    "username": "John Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "1234567890",
    "industry": "Technology",
    "company": {
      "name": "Acme Corp",
      "address": "123 Main St",
      "companyEmail": "contact@acme.com",
      "website": "https://acme.com"
    }
  }
- **Response:**  
  ```json
  {
    "client": {
        "id": 101,
        "username": "John Doe",
        "email": "john.doe@example.com"
    }
  }
- **Authentication:** N/A

### **Get Rejected Clients**
- **Endpoint:** `GET /api/client/rejected`
- **Request:** `None`
- **Response:**  
  ```json
    [
        {
            "id": 5,
            "username": "Jane Doe",
            "email": "jane.doe@example.com",
            "rejectedAt": "2024-03-15T12:00:00Z",
            "company": { "name": "XYZ Inc.", "industry": "Finance" }
        }
    ]
- **Authentication:** Requires Bearer Token

### **Reinstate a Rejected Client**
- **Endpoint:** `POST /api/client/reinstate/{clientId}`
- **Request:** `None`
- **Response:**  
  ```json
    { "status": "success", "message": "Client reinstated successfully" }
- **Authentication:** Requires Bearer Token

### **Permanently Reject a Client**
- **Endpoint:** `DELETE /api/client/permanent-reject/{clientId}`
- **Request:** `None`
- **Response:**  
  ```json
    { "status": "success", "message": "Client permanently rejected" }
- **Authentication:** Requires Bearer Token

### **Get Applied Clients**
- **Endpoint:** `GET /api/client/applied`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
        "id": 8,
        "username": "Mark Smith",
        "email": "mark@example.com",
        "company": { "name": "ABC Ltd.", "industry": "Healthcare" }
    }
  ]
- **Authentication:** Requires Bearer Token

### **Approve a Client**
- **Endpoint:** `POST /api/client/approve/{clientId}`
- **Request:** `None`
- **Response:**  
  ```json
    { "status": "success", "message": "Client approved" }
- **Authentication:** Requires Bearer Token

### **Reject a Client**
- **Endpoint:** `POST /api/client/reject/{clientId}`
- **Request:** `None`
- **Response:**  
  ```json
    { "status": "success", "message": "Client rejected" }
- **Authentication:** Requires Bearer Token

## **Improvement Action**
### **Fetch Improvement Actions for an Evaluation Point**
- **Endpoint:** `GET /api/improvement/point/{companyId}/{pointId}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
        "id": 1,
        "categoryName": "Fire Safety",
        "actionDescription": "Ensure all fire exits are clearly marked."
    }
  ]
- **Authentication:** Requires Bearer Token

### **Submit New Improvement Action**
- **Endpoint:** `POST /api/improvement/submit`
- **Request:** 
  ```json
  {
    "companyId": 10,
    "categoryId": 3,
    "pointId": 101,
    "actionDescription": "Implement monthly fire drills."
  }
- **Response:**  
  ```json
  {
    "status": "success",
    "message": "Improvement action submitted successfully."
  }
- **Authentication:** Requires Bearer Token

## Past Summaries
### **Fetch Past Summaries**
- **Endpoint:** `GET /api/past-summaries/{companyId}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
      "year": "2022",
      "summary": "Health & Safety compliance improved by 10%."
    },
    {
      "year": "2023",
      "summary": "Fire safety measures enhanced."
    },
    {
      "year": "2024",
      "summary": "Overall risk assessment completed."
    }
  ]
- **Authentication:** Requires Bearer Token

## Evidence
### **Fetch Existing Evidence**
- **Endpoint:** `GET /api/evidence/point/{companyId}/{pointId}`
- **Request:** `None`
- **Response:**  
  ```json
  [
    {
      "id": 10,
      "adminComment": "Ensure fire exit is clear.",
      "evidenceFileUrl": "https://example.com/evidence/fire_exit.jpg"
    }
  ]
- **Authentication:** Requires Bearer Token

### **Submit New Evidence**
- **Endpoint:** `POST /api/evidence/submit`
- **Request:** 

    Multipart Form Data:
    - companyId: 10
    - categoryId: 3
    - pointId: 101
    - adminComment: "Added additional fire exit signs."
    - file: (Uploaded File)
- **Response:**  
  ```json
  {
    "status": "success",
    "message": "Evidence submitted successfully."
  }
- **Authentication:** Requires Bearer Token

### **Download Evidence File**
- **Endpoint:** `GET /api/evidence/download/{fileName}`
- **Request:** `None`
- **Response:**  `File Download`
- **Authentication:** Requires Bearer Token

## User Graph Summary
### **Fetch Graph Data**
- **Endpoint:** `POST /api/evidence/submit`
- **Request:** `None`
- **Response:**  
  ```json
  {
    "pieChart": [
        { "name": "Exceptional", "value": 40 },
        { "name": "Good", "value": 30 },
        { "name": "Basic", "value": 15 },
        { "name": "Improvement", "value": 10 },
        { "name": "Unsatisfactory", "value": 5 }
    ],
    "barChart": [
        { "metric": "Metric A", "value": 65 },
        { "metric": "Metric B", "value": 59 }
    ],
    "lineChart": [
        { "week": "Week 1", "value": 10 },
        { "week": "Week 2", "value": 30 }
    ]
  }
- **Authentication:** Requires Bearer Token

## Email Verification
### **Verify Email**
- **Endpoint:** `GET /api/client/verify-email?token={token}`
- **Request:** `None`
- **Response (Success):**  
  ```json
  {
    "status": "success",
    "message": "Email verified successfully."
  }
- **Response (Fail):**  
  ```json
  {
    "status": "error",
    "message": "Invalid or expired token."
  }
- **Authentication:** N/A
