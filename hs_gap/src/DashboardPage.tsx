import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import { Link } from "react-router-dom";
import "./css/DashboardPage.css";

const createButtons = () => {
}

function Dashboard(){
    const name = "User";
    const categories = ["Policy","Management", "Documented System", "Meetings", "Performance Measurement", "Committee & Representatives", "Investigation Process", "Incident Reporting", "Training Plan", "Risk Management Process", "Audit & Inspection Process", "Improvement Plan"];
    const row1 = ["Policy","Management", "Documented System", "Meetings"]
    const row2 = ["Performance Measurement", "Committee & Representatives", "Investigation Process", "Incident Reporting"]
    const row3 = ["Training Plan", "Risk Management Process", "Audit & Inspection Process", "Improvement Plan"]
    const sum_ops = ["View Summary", "Download Summary"]
    return (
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
        <div className="row1">
            {row1.map(cat => <button className="btn btn-primary" id={cat} type="button" onClick={() => window.open("/Policy")}>{cat}</button>)}
        </div>
        <div className="row2">
            {row2.map(cat => <button className="btn btn-primary"  id={cat} type="button">{cat}</button>)}
        </div>
        <div className="row3">
            {row3.map(cat => <button className="btn btn-primary"  id={cat} type="button">{cat}</button>)}
        </div>
        <div className="summary-options">
            {sum_ops.map(cat => <button className="btn btn-summary"   id={cat} type="button">{cat}</button>)}
        </div>
            </>
    )

}

export default Dashboard;