import React from "react";
import OverallHomepage from "./OverallHomepage";
import ApplicationPage from "./ApplicationPage";
import DashboardPage from "./DashboardPage";
import Login from "./Login";
import PolicyPage from "./PolicyPage.tsx";
import PastSummaries from "./PastSummaries.tsx";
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
        <Route path="/Policy" element={<PolicyPage />} />
        <Route path="/PastSummaries" element={<PastSummaries />} />
      </Routes>
    </Router>
  );
}

export default AppComponent;