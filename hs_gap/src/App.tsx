import React from "react";
import OverallHomepage from "./OverallHomepage";
import ApplicationPage from "./ApplicationPage";
import DashboardPage from "./DashboardPage";
import Login from "./Login";
import PastSummaries from "./PastSummaries";
import CategoryPage from "./CategoryPage";
import PieChart from "./PieChartTest";
import DonutChart from "./DonutChart";
import NightingaleChart from "./NightingaleChart";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import AdminHomepage from "./AdminHomepage";
import AdminSummaryPage from "./AdminSummaryPage";
import ImprovementDetailPage from "./ImprovementDetailPage";
import AdminCategories from "./AdminCategories";
import SubmitEvidence from "./SubmitEvidence";
import PasswordSetup from "./PasswordSetup";
import SummaryPage from "./Component/SummaryPage";
import ViewEvidence from "./ViewEvidence";
import VerifyEmail from "./VerifyEmail";
import AppliedCompaniesPage from "./AppliedCompaniesPage";
import AdminDecision from "./AdminDecisonPage";

import UserGraphSummary from "./UserGraphSummary";
import ClientSummaryPage from "./ClientSummaryPage";
import CategoryImprovementDetail from "./CategoryImprovementDetail";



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
<<<<<<< hs_gap/src/App.tsx
        <Route path="/ImprovementDetailPage"element={<ImprovementDetailPage />}/>
        <Route path="/PieChart" element={<PieChart />} />
        <Route path="/DonutChart" element={<DonutChart />} />
        <Route path="/NightingaleChart" element={<NightingaleChart />} />
        <Route path="/SummaryPage2024" element={<SummaryPage2024 />} />
        <Route path="/SummaryPage2023" element={<SummaryPage2023 />} />
        <Route path="/SummaryPage2022" element={<SummaryPage2022 />} />
        <Route path="/SubmitEvidence" element={<SubmitEvidence />} />
        <Route path="/PieChart" element={<PieChart />} />
        <Route path="/DonutChart" element={<DonutChart />} />
        <Route path="/NightingaleChart" element={<NightingaleChart />} />
        <Route path="/password-setup" element={<PasswordSetup />} />
        <Route path="/AdminCategories" element={<AdminCategories />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/SubmitEvidence" element={<SubmitEvidence />} />
        <Route path="/admin/applied-companies" element={<AppliedCompaniesPage />} />
        <Route path="/admin/admin-decision/:companyId" element={<AdminDecision />} />
=======
        <Route path="/ImprovementDetailPage" element={<ImprovementDetailPage />} />
        <Route path="/SubmitEvidence" element={<SubmitEvidence />} />
        <Route path="/PasswordSetup" element = {<PasswordSetup/>} />
        <Route path = "/AdminCategories" element = {<AdminCategories/>} />
        <Route path = "/SummaryPage/:year" element = {<SummaryPage/>} />
        <Route path="/view-evidence/:categoryName/:evaluationPointId" element={<ViewEvidence />} />
        <Route path="/ImprovementDetailPage" element={<ImprovementDetailPage />} />
        <Route path="/PieChart" element={<PieChart />} />
        <Route path="/DonutChart" element={<DonutChart />} />
        <Route path="/NightingaleChart" element={<NightingaleChart />} />
        <Route path="/ClientSummaryPage" element={<ClientSummaryPage />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/ClientSummaryPage/:categoryName" element={<CategoryImprovementDetail />}/>
        <Route path = "/UserGraphSummary" element = {<UserGraphSummary/>}/>
>>>>>>> hs_gap/src/App.tsx
      </Routes>
    </Router>
  );
}

export default AppComponent;
