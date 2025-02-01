import React, { useState } from "react";
import "./css/ApplicationPage.css";
import Navbar from "./Component/Navbar";
import { Link } from "react-router-dom";

const ApplicationPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const industries = [
    "Technology (IT & Software)",
    "Healthcare & Biotech",
    "Finance & Banking",
    "Retail & E-commerce",
    "Manufacturing & Industrial",
    "Energy & Utilities",
    "Construction & Real Estate",
    "Transportation & Logistics",
    "Education & Research",
    "Entertainment & Media",
    "Agriculture & Food Industry",
    "Government & Public Services",
    "Other"
  ];

  const validateForm = (formData: any) => {
    let errors: { [key: string]: string } = {};

    if (!formData.companyName.trim()) errors.companyName = "Company name is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.companyEmail.trim() || !emailRegex.test(formData.companyEmail)) {
      errors.companyEmail = "Enter a valid email address";
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
      errors.phone = "Enter a valid phone number";
    }

    if (!formData.address.trim()) errors.address = "Address is required";
    if (!formData.industry.trim()) errors.industry = "Please select an industry";

    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.contactEmail.trim() || !emailRegex.test(formData.contactEmail)) {
      errors.contactEmail = "Enter a valid email address";
    }
    if (!formData.contactPhone.trim() || !phoneRegex.test(formData.contactPhone)) {
      errors.contactPhone = "Enter a valid phone number";
    }

    return errors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const formData = {
      companyName: (document.getElementById("companyName") as HTMLInputElement)?.value,
      companyEmail: (document.getElementById("companyEmail") as HTMLInputElement)?.value,
      phone: (document.getElementById("phone") as HTMLInputElement)?.value,
      address: (document.getElementById("address") as HTMLInputElement)?.value,
      industry: selectedIndustry,
      fullName: (document.getElementById("fullName") as HTMLInputElement)?.value,
      contactEmail: (document.getElementById("contactEmail") as HTMLInputElement)?.value,
      contactPhone: (document.getElementById("contactPhone") as HTMLInputElement)?.value,
    };

    const errors = validateForm(formData);
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="d-flex">
          <Link className="btn apply-btn" to="/OverallHomepage" role="button">
            Home Page
          </Link>
        </div>
      </div>

      <div className="background-container">
        <main className="application-content">
          <div className="form-container">
            <h1 className="form-header text-center">
              Interested in partnering with us? Complete your application today!
            </h1>

            <div className="form-sections">
              <div className="form-section">
                <h2>Company Information</h2>
                <form>
                  <div className="input-group">
                    {formErrors.companyName && <span className="error-message">{formErrors.companyName}</span>}
                    <input type="text" id="companyName" placeholder="Company Name" />
                  </div>

                  <div className="input-group">
                    {formErrors.companyEmail && <span className="error-message">{formErrors.companyEmail}</span>}
                    <input type="email" id="companyEmail" placeholder="Company Email" />
                  </div>

                  <div className="input-group">
                    {formErrors.phone && <span className="error-message">{formErrors.phone}</span>}
                    <input type="tel" id="phone" placeholder="Phone Number" />
                  </div>

                  <div className="input-group">
                    {formErrors.address && <span className="error-message">{formErrors.address}</span>}
                    <input type="text" id="address" placeholder="Address" />
                  </div>

                  <div className="input-group">
                    {formErrors.industry && <span className="error-message">{formErrors.industry}</span>}
                    <select
                      value={selectedIndustry}
                      onChange={(e) => setSelectedIndustry(e.target.value)}
                      className={`dropdown-input ${selectedIndustry ? "has-value" : ""}`}
                    >
                      <option value="" disabled>
                        Select Industry
                      </option>
                      {industries.map((industry, index) => (
                        <option key={index} value={industry}>{industry}</option>
                      ))}
                    </select>
                  </div>
                </form>
              </div>

              <div className="form-section">
                <h2>Personal Contact Details</h2>
                <form>
                  <div className="input-group">
                    {formErrors.fullName && <span className="error-message">{formErrors.fullName}</span>}
                    <input type="text" id="fullName" placeholder="Full Name" />
                  </div>

                  <div className="input-group">
                    {formErrors.contactEmail && <span className="error-message">{formErrors.contactEmail}</span>}
                    <input type="text" id="contactEmail" placeholder="Personal Email" />
                  </div>

                  <div className="input-group">
                    {formErrors.contactPhone && <span className="error-message">{formErrors.contactPhone}</span>}
                    <input type="text" id="contactPhone" placeholder="Personal Phone Number" />
                  </div>

                  <div className="text-center">
                    <button onClick={handleSubmit} className="submit-button mt-4">
                      Submit
                    </button>
                  </div>
                  <div className="partner-link text-center mt-3">
                    Already partner with us? <Link to="/login">Login</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default ApplicationPage;