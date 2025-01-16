import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import { Link } from "react-router-dom";
import "./css/OtherDashboard.css";
import { useState } from "react";

function OtherDashboard(){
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

<div>
            <table className="dashboard">
                <tr>
                    <td id="policy-box">Policy</td>
                    <td>Management</td>
                    <td >Documented System</td>
                    <td >Meetings</td>
                </tr>
                <tr>
                    <td >Performance Measurement</td>
                    <td >Committee & Representatives</td>
                    <td >Investigation Process</td>
                    <td>Incident Reporting</td>
                </tr>
                <tr>
                    <td >Training Plan</td>
                    <td >Risk Management Process</td>
                    <td >Audit & Inspection Process</td>
                    <td >Improvement Plan</td>
                </tr>
            </table>
            </div>
            </>
    )
}

export default OtherDashboard;