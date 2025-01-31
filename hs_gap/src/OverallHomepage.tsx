import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import { Link, useNavigate } from "react-router-dom";

const OverallHomepage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/login", { replace: true });

  };

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="d-flex">
          {isLoggedIn ? (
            <>
              <Link
                className="btn login-btn me-4"
                to="/DashboardPage"
                role="button"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <a className="btn login-btn me-4" href="/Login" role="button">
              Login
            </a>
          )}
          <Link className="btn apply-btn" to="/ApplicationPage" role="button">
            Apply
          </Link>
          <button
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
        </div>
      </div>
      <div className="intro-company">
        <span className="company-content">
          <p className="company-first-paragraph">
            Gordon Foley Consulting Ltd. is an independent Health, Safety and
            Risk Management Consultancy.
          </p>
          <p className="company-rest-paragraphs">
            We are a group of experienced risk, health and safety consultants
            working closely to support organisations who operate in various
            sectors in the UK and Internationally to professionally manage their
            risk. <br />
            WE ARE ALSO An Ideagen LUCIDITY PARTNER OFFERING CLIENTS EHS
            SOFTWARE SOLUTIONS.
          </p>
        </span>
      </div>
      <div className="intro-gap-analysis">
        <span className="gap-analysis-content">
          <p className="analysis-title">What is the Gap Analysis Tool?</p>
          <p className="analysis-first-paragraph">
            The purpose of the Gap Analysis tool is to identify where an
            organisation currently sits in relation to its management of health
            and safety.
          </p>
          <p className="analysis-rest-paragraphs">
            The Gap Analysis applies a set of questions which cover the general
            scope of a health and safety management system. <br />
            <br />
            The system is largely defined as what the organisation does to
            manage health and safety from Policy to Practice. <br />
            <br />
            The Gap Analysis outputs provide a benchmark against what Gordon
            Foley consider to be "best in class", alongside the generation of a
            phased improvement and change plan for health and safety management
            within the organisation. <br />
            <br />
            The Gap Analysis can then be repeated periodically to measure
            progress from the original benchmark.
          </p>
        </span>
        <span className="gap-analysis-video">
          <video width="550" controls>
            <source src="#" type="#" />
            Your browser does not support the video tag.
          </video>
        </span>
      </div>
    </>
  );
};

export default OverallHomepage;