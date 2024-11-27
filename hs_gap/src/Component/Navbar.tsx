import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar custom-navbar">
      <div className="container-fluid flex">
        <a className="navbar-brand" href="https://gordon-foley.com/">
          <img
            src="/image/Logo.png"
            alt="Logo"
            height="50"
            className="d-inline-block"
          />
          <span className="navbar-text">Health & Safety Gap Analysis</span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
