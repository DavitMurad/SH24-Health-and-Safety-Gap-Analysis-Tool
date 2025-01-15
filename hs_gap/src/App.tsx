import React from "react";
import OverallHomepage from "./OverallHomepage";
import ApplicationPage from "./ApplicationPage";
import UserLoginPage from "./UserLoginPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./Login";

function AppComponent() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OverallHomepage />} />
        <Route path="/ApplicationPage" element={<ApplicationPage />} />
        <Route path="/OverallHomepage" element={<OverallHomepage />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default AppComponent;