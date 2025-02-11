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
import AdminCategories from "./AdminCategories";
import SubmitEvidence from "./SubmitEvidence";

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
        <Route path="/PieChart" element={<PieChart />} />
        <Route path="/DonutChart" element={<DonutChart />} />
        <Route path="/NightingaleChart" element={<NightingaleChart />} />
        <Route path="/admin/:companyName" element={<AdminSummaryPage />} />
        <Route path="/AdminCategories" element={<AdminCategories />} />
        <Route path="/AdminCategories" element={<AdminCategories />} />
        <Route path="/SubmitEvidence" element={<SubmitEvidence />} />

      </Routes>
    </Router>
  );
}

export default AppComponent;
