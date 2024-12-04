import React from "react";
import OverallHomepage from "./OverallHomepage";
import ApplicationPage from "./ApplicationPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function AppComponent() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OverallHomepage />} />
        <Route path="/ApplicationPage" element={<ApplicationPage />} />
        <Route path="/OverallHomepage" element={<OverallHomepage />} />
      </Routes>
    </Router>
  );
}

export default AppComponent;