# SH24 Health and Safety Gap Analysis Tool

## Project Description

We are collaborating with [<u>Gordon-foley Consulting</u>](https://gordon-foley.com) to develop a Health and Safety Gap Analysis Tool for evaluating and providing feedback on their customers' health and safety compliance. Previously, Gordon-Foley relied on Excel-based assessments, which were manual and time-consuming.

To improve efficiency, we are building a web-based solution that digitizes their process, allowing for automated scoring, detailed commenting, and structured reporting. This new platform enhances usability, reduces errors, and provides a more seamless experience for both assessors and customers.

## Running the service

### Installation (If using the source code)

#### Prerequisites

Ensure you have the following installed on your machine:

- Docker
- Docker Compose

#### Clone the Repository

```
git clone https://stgit.dcs.gla.ac.uk/team-project-h/2024/sh24/sh24-main.git
cd sh24-main
```

#### Build & Start the Website

Run the following command to build and start both the backend (spring-app) and frontend (hs_gap):

```
docker-compose up --build
```

#### Stop running the Website

Run the following command:

```
docker-compose down
```

### Using direct link

The project can be directly accessed by using the following link: https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io. The project is deployed through Azure Containerapps where the frontend (hs_gap) and backend (spring-app) are in separate but connected Containerapps. There is no continous deployment set up currently. To push changes contact Juliet Wallace 2760588w@student.gla.ac.uk who has access to the Containerapps and can push these changes. No environment variables are needed.

## Usage

### 1. Running the project

#### Running with source code

Once the installation is complete, start the project using:

```
docker-compose up --build
```

This will:

- Start the Spring Boot backend at http://localhost:8080
- Start the frontend application at http://localhost:3000

You can now open the frontend in your browser and interact with the system.

#### Enter through link

The project can be directly accessed by using the following link: https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io. The project is deployed through Azure Containerapps where the frontend (hs_gap) and backend (spring-app) are in separate but connected Containerapps. There is no continous deployment set up currently. To push changes contact Juliet Wallace 2760588w@student.gla.ac.uk who has access to the Containerapps and can push these changes. No environment variables are needed.

### 2. Workflow

#### Work as admin

STEP 1: Login as admin

- Navigate to Login page.
- Login with admin email address and password.

STEP 2: Approve or reject applied clients

- Navigate to AdminHomePage
- Click 'Applied Companies' on the right top corner.
- Approved or rejected applied companies.

STEP 3: Scoring the approved companies

- Navigate to AdminHomePage
- Click 'New Summary' on the right top corner.
- Click the company name you want to score.
- Go to company's evaluation page and put score for each category.
- Admin can also write improvement actions or upload files as evidences for scoring.
- Click submit to finish the evaluation.

STEP 4: View evaluation for existing companies

- Navigate to AdminHomePage
- Enter the full company name in the search bar and click the company name shows.
- Can also click 'All Companies' in the dropdown menu at right top corner which shows with the admin name to see all companies.

#### Work as client

STEP 1: (If not applied before) Apply for evaluation and setup account

- Navigate to ApplicationPage
- Fill the table and submit.
- Click the link inside the email send to the applied email address to verify your email address.
- If your application has been approved, client will receive another email to setup password.

STEP 2: Login and see the scores

- Navigate to Login
- Enter the registered email address and password.
- Navigate to DashboardPage
- Click each category to see detailed scores, improvement actions and evidence files.
- Can also see overall score summary by clicking 'View Summary' in Dashboard.
- Click 'View Graph' to see score distribution graphs.

STEP 3: Download report

- Click 'Download Summary' in either Dashboard page or view summary page to download the score report.

STEP 4: (If have) See summaries for past years

- Click 'Past Summaries' in the dropdown menu on the right top corner which shows as client name.
- See scores trend for past years or click left buttons to see past score summary.

### 3. API Endpoints

This project includes multiple API endpoints to handle authentication, reports, evaluations, and user interactions.

#### Common API Calls:

- **Login:** `POST /api/login`
- **Get Categories:** `GET /api/categories`
- **Fetch Scores:** `GET /api/point/{userId}/{companyId}/{reportId}/{categoryId}/scores`
- **Submit Scores:** `POST /api/point/{userId}/{companyId}/{reportId}/{categoryId}/submit`

📖 **[View Full API Documentation](API_DOCUMENTATION.md)**

## Project File Structure

```
/sh24-main
│── README.md                  # Project documentation
│── API_DOCUMENTATION.md       # API full documentation
│── CONTRIBUTING.md            # Instructions for contributing
│── docker-compose.yaml        # Docker configuration
│── /spring-app                # Backend (Spring Boot)
│   │── Dockerfile             # Backend Docker configuration
│   │── pom.xml                # Maven configuration
│   ├── src/
│   │   ├── main/java/com/example/
│   │   │   ├── spring_app
│   │   │   │   ├── Controllers/        # REST API Controllers
│   │   │   │   ├── repository/        # Database access
│   │   │   ├── CorsConfig.java   # Main Spring Boot application
│   │   ├── resources/
│   │   │   ├── application.properties  # Configuration file
│   ├── test/                      # Unit tests for backend
│── /hs_gap                         # Frontend (React)
│   │── Dockerfile                 # Frontend Docker configuration
│   │── package.json               # Node.js dependencies
│   ├── public/                    # Static assets
│   ├── src/                        # Frontend source code
│   │   ├── components/             # UI components
│   │   ├── css/                    # CSS files
│   │   ├── tests/                  # Unit tests for frontend
│   │   ├── App.tsx                  # Main entry point
│   │   ├── index.tsx                # React/Vue entry
│   │   ├── page1.tsx               # All the pages
│── .gitignore                       # Files to exclude from Git
```

## Contributing

**[See CONTRIBUTING.md](CONTRIBUTING.md)**

## License

**[See LICENSE](LICENSE)**
