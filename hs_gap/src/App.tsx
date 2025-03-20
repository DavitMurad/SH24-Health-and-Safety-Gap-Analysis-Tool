import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OverallHomepage from "./OverallHomepage";
import ApplicationPage from "./ApplicationPage";
import DashboardPage from "./DashboardPage";
import Login from "./Login";
import PastSummaries from "./PastSummaries";
import CategoryPage from "./CategoryPage";
import PieChart from "./PieChartTest";
import DonutChart from "./DonutChart";
import NightingaleChart from "./NightingaleChart";
import AdminHomepage from "./AdminHomepage";
import AdminSummaryPage from "./AdminSummaryPage";
import ImprovementDetailPage from "./ImprovementDetailPage";
import AdminCategories from "./AdminCategories";
import SubmitEvidence from "./SubmitEvidence";
import PasswordSetup from "./PasswordSetup";
import SummaryPage from "./SummaryPage";
import ViewEvidence from "./ViewEvidence";
import VerifyEmail from "./VerifyEmail";
import AppliedCompaniesPage from "./AppliedCompaniesPage";
import UserGraphSummary from "./UserGraphSummary";
import ClientSummaryPage from "./ClientSummaryPage";
import CategoryImprovementDetail from "./CategoryImprovementDetail";
import ApplicationReject from "./ApplicationReject";
import ViewImprovementAction from "./ViewImprovementAction";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import AdminGraphSummary from "./AdminGraphSummary";

function AppComponent() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OverallHomepage />} />
        <Route path="/ApplicationPage" element={<ApplicationPage />} />
        <Route path="/OverallHomepage" element={<OverallHomepage />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/DashBoardPage" element={<DashboardPage />} />
        <Route path="/PastSummaries" element={<PastSummaries />} />
        <Route path="/categories/:slug" element={<CategoryPage />} />
        <Route path="/AdminHomepage" element={<AdminHomepage />} />
        <Route path="/admin/:companyName" element={<AdminSummaryPage />} />
        <Route
          path="/ImprovementDetailPage"
          element={<ImprovementDetailPage />}
        />
        <Route path="/PieChart" element={<PieChart />} />
        <Route path="/DonutChart" element={<DonutChart />} />
        <Route path="/SubmitEvidence" element={<SubmitEvidence />} />
        <Route path="/NightingaleChart" element={<NightingaleChart />} />
        <Route path="/password-setup" element={<PasswordSetup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route
          path="/admin/applied-companies"
          element={<AppliedCompaniesPage />}
        />
        <Route path="/PasswordSetup" element={<PasswordSetup />} />
        <Route
          path="/AdminCategories/company/:companyName"
          element={<AdminCategories />}
        />
        <Route path="/SummaryPage/:year" element={<SummaryPage />} />
        <Route
          path="/view-evidence/:categoryName/:evaluationPointId/:reportId"
          element={<ViewEvidence />}
        />
        <Route
          path="/ClientSummaryPage/:companyId/:reportId"
          element={<ClientSummaryPage />}
        />
        <Route
          path="/ClientImprovementDetail/:category"
          element={<CategoryImprovementDetail />}
        />
        <Route path="/UserGraphSummary" element={<UserGraphSummary />} />
        <Route path="/Loader" element={<UserGraphSummary />} />
        <Route
          path="/admin/rejected-applications"
          element={<ApplicationReject />}
        />
        <Route
          path="/view-improvement-action/:categoryName/:id/:reportId"
          element={<ViewImprovementAction />}
        />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
<<<<<<< HEAD
        <Route path="/admin/company-graphs/:companyName" element={<AdminGraphSummary />} />
        

=======
>>>>>>> origin/main
      </Routes>
    </Router>
  );
}

export default AppComponent;
