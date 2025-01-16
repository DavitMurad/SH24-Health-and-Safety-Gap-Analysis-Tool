import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import { Link } from "react-router-dom";
import "./css/DashboardGrid.css";

function DashboardGrid(){
    const name = "User";
    return(
        <><div className="navbar">
            <Navbar />
            <div className="d-flex">
                <Link className="btn apply-btn" to="/OverallHomepage" role="button">
                    Home Page
                </Link>
            </div>
        </div><div className="welcome-heading">
                Welcome to your dashboard {name}!
            </div>
            <div className="welcome-message">Click on a category to view results</div>
        <div className="grid">
            <div>Policy</div>
            <div>Management</div>
            <div >Documented System</div>
            <div >Meetings</div>

            <div >Performance Measurement</div>
            <div>Committee & Representatives</div>
            <div >Investigation Process</div>
            <div>Incident Reporting</div>

            <div >Training Plan</div>
            <div >Risk Management Process</div>
            <div >Audit & Inspection Process</div>
            <div >Improvement Plan</div>

        </div>


</>
    )
}

export default DashboardGrid;