import React from 'react';
import './css/ApplicationPage.css';

const ApplicationPage: React.FC = () => {
  return (
    <div className="application-page">
      <header className="application-header">
        <img
          src="/path-to-logo.png"
          alt="Company Logo"
          className="company-logo"
        />
        <div className="auth-buttons">
          <button className="auth-button">Login</button>
          <button className="auth-button register-button">Register</button>
        </div>
      </header>
      <main className="application-content">
        <h1>Interested in partnering with us? Complete your application today!</h1>
        <div className="form-container">
          <div className="form-section">
            <h2>Basic Information</h2>
            <form>
              <input type="text" placeholder="Company name" />
              <input type="email" placeholder="Email" />
              <input type="tel" placeholder="Phone Number" />
              <input type="text" placeholder="Address" />
            </form>
          </div>
          <div className="form-section">
            <h2>Background and Experience</h2>
            <form>
              <input type="text" placeholder="Current Occupation/Title" />
              <input type="text" placeholder="Reason for Applying" />
              <input type="date" placeholder="Preferred Start Date" />
              <input type="url" placeholder="LinkedIn Profile or Website/Portfolio" />
            </form>
          </div>
        </div>
        <button className="submit-button">Submit</button>
        <p className="partner-link">
          Already partner with us? <a href="/login">Login</a>
        </p>
      </main>
    </div>
  );
};

export default ApplicationPage;
