import React from "react";
import OverallHomepage from "./OverallHomepage";
import ApplicationPage from "./ApplicationPage";
import DashboardPage from "./DashboardPage";
import OtherDashboard from "./otherDashboard.tsx";
import Login from "./Login";
import PolicyPage from "./PolicyPage.tsx";
import DashboardGrid from "./DashboardGrid.tsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function AppComponent() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OverallHomepage />} />
        <Route path="/ApplicationPage" element={<ApplicationPage />} />
        <Route path="/OverallHomepage" element={<OverallHomepage />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/DashBoardPage" element={<DashboardPage />} />
        <Route path="/otherdb" element={<OtherDashboard />} />
        <Route path="/dashboard" element={<DashboardGrid />} />
        <Route path="/Policy" element={<PolicyPage />} />
      </Routes>
    </Router>
  );
}

export default AppComponent;