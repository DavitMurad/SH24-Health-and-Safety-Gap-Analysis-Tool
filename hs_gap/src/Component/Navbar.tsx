// Navbar.tsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/Navbar.css";

function Navbar() {
  return (
    <div className="navbar-wrapper">
      <a className="navbar-brand" href="https://gordon-foley.com/">
        <img
          src="/image/Logo.png"
          alt="Logo"
          height="50"
          className="navbar-logo"
        />
        <span className="navbar-text">Health & Safety Gap Analysis</span>
      </a>
    </div>
  );
}

export default Navbar;
