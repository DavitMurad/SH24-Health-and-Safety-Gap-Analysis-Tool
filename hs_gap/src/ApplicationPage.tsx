import React, { useState } from "react";
import './css/ApplicationPage.css';
import Navbar from "./Component/Navbar";
import { Link } from "react-router-dom";

const ApplicationPage: React.FC = () => {
  // state to control the modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // handler to show the modal on form submission
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault(); // prevent default form submission
    setIsModalOpen(true); // show the modal
  };

  // handler to close the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Navbar with Home Page button */}
      <div className="navbar">
        <Navbar />
        <div className="d-flex">
          <Link className="btn apply-btn" to="/OverallHomepage" role="button">
            Home Page
          </Link>
        </div>
      </div>

      {/* Main Application Content */}
      <div className="background-container">
        <main className="application-content">
          <div className="form-container">
            {/* Header inside the form-container */}
            <h1 className="form-header text-center">
              Interested in partnering with us? Complete your application today!
            </h1>

            <div className="form-sections">
              {/* Basic Information Section */}
              <div className="form-section">
                <h2>Basic Information</h2>
                <form>
                  <input type="text" placeholder="Company Name" />
                  <input type="email" placeholder="Email" />
                  <input type="tel" placeholder="Phone Number" />
                  <input type="text" placeholder="Address" />
                </form>
              </div>

              {/* Background and Experience Section */}
              <div className="form-section">
                <h2>Background and Experience</h2>
                <form>
                  <input type="text" placeholder="Current Occupation/Title" />
                  <input type="text" placeholder="Reason for Applying" />
                  <input type="date" placeholder="Preferred Start Date" />
                  <input type="text" placeholder="LinkedIn Profile or Website/Portfolio" />
                </form>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button onClick={handleSubmit} className="submit-button mt-4">Submit</button>
            </div>
            <div className="partner-link text-center mt-3">
              Already partner with us? <Link to="/Login">Login</Link>
            </div>
          </div>
        </main>

        {/* Modal for confirmation message */}
        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <img
                src="/image/Logo.png"
                alt="Gordon Foley Consulting Logo"
                className="modal-logo"
              />
              <h2>Thank you for signing up!</h2>
              <p>
                We’ve received your application to partner with Gordon Foley Health and Safety Gap Analysis Tool. 
                Our team will review your details and get in touch with you shortly via email.
              </p>
              <p>Once again, thank you for your interest!</p>
              <button className="close-button" onClick={handleCloseModal}>Close</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ApplicationPage;
