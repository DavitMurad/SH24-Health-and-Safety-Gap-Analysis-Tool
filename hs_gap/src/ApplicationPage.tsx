import React, { useState } from "react";
import "./css/ApplicationPage.css";
import Navbar from "./Component/Navbar";
import { Link } from "react-router-dom";
import Loader from "./Component/Loader";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

const ApplicationPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [duplicateEmailError, setDuplicateEmailError] = useState("");
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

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
    "Accomodations & Shelters",
    "Other",
  ];

  const validateForm = (formData: any) => {
    let errors: { [key: string]: string } = {};

    if (!formData.company.name.trim())
      errors.companyName = "Company name is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      errors.companyEmail = "Enter a valid email address";
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (
      !formData.phoneNumber.trim() ||
      !phoneRegex.test(formData.phoneNumber)
    ) {
      errors.phone = "Enter a valid phone number";
    }

    if (!formData.company.address.trim())
      errors.address = "Address is required";
    if (!formData.industry.trim())
      errors.industry = "Please select an industry";

    if (!formData.username.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      errors.contactEmail = "Enter a valid email address";
    }
    if (
      !formData.phoneNumber.trim() ||
      !phoneRegex.test(formData.phoneNumber)
    ) {
      errors.contactPhone = "Enter a valid phone number";
    }

    return errors;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormErrors({});
    setDuplicateEmailError("");
    setLoading(true); // Show loader when starting submission

    const formData = {
      username: (document.getElementById("fullName") as HTMLInputElement)
        ?.value,
      email: (document.getElementById("contactEmail") as HTMLInputElement)
        ?.value,
      phoneNumber: (document.getElementById("contactPhone") as HTMLInputElement)
        ?.value,
      address_location: (document.getElementById("address") as HTMLInputElement)
        ?.value,
      industry: selectedIndustry,
      company: {
        name: (document.getElementById("companyName") as HTMLInputElement)
          ?.value,
        address: (document.getElementById("address") as HTMLInputElement)
          ?.value,
        industry: selectedIndustry,
        companyEmail: (
          document.getElementById("companyEmail") as HTMLInputElement
        )?.value,
        website: (document.getElementById("website") as HTMLInputElement)
          ?.value,
      },
    };

    const errors = validateForm(formData);

    if (Object.keys(errors).length > 0) {
      console.log("Validation Errors:", errors);
      setFormErrors(errors);
      setLoading(false); // Hide loader if form validation fails
      return;
    }

    console.log("🚀 Sending Form Data:", JSON.stringify(formData, null, 2));

    try {
      const response = await fetch(
        buildApiUrl(API_ENDPOINTS.CLIENTREGISTER),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      console.log("Response Status:", response.status);
      
      // Always hide loader after response is received, regardless of success or failure
      setLoading(false);

      if (response.ok) {
        const responseData = await response.json();
        console.log("Server Response:", responseData);
        setSubmittedData(responseData.client);
        setIsModalOpen(true);
      } else {
        const errorData = await response.json();
        console.error("Registration Failed:", errorData);

        if (errorData.error === "Email is already in use") {
          setDuplicateEmailError(
            `This email (${errorData.email}) is already registered!`
          );
        } else {
          setDuplicateEmailError(
            "An unexpected error occurred. Please try again."
          );
        }
      }
    } catch (error) {
      // Handle any unexpected errors and hide loader
      console.error("Error submitting form:", error);
      setDuplicateEmailError("Something went wrong. Please try again later.");
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {loading && <Loader />}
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
                    {formErrors.companyName && (
                      <span className="error-message">
                        {formErrors.companyName}
                      </span>
                    )}
                    <input
                      type="text"
                      id="companyName"
                      placeholder="Company Name"
                    />
                  </div>

                  <div className="input-group">
                    {duplicateEmailError && (
                      <span className="error-message">
                        {duplicateEmailError}
                      </span>
                    )}
                    {formErrors.companyEmail && (
                      <span className="error-message">
                        {formErrors.companyEmail}
                      </span>
                    )}
                    <input
                      type="email"
                      id="companyEmail"
                      placeholder="Company Email (Optional)"
                    />
                  </div>

                  <div className="input-group">
                    {formErrors.phone && (
                      <span className="error-message">{formErrors.phone}</span>
                    )}
                    <input
                      type="tel"
                      id="contactPhone"
                      placeholder="Phone Number"
                    />
                  </div>

                  <div className="input-group">
                    {formErrors.address && (
                      <span className="error-message">
                        {formErrors.address}
                      </span>
                    )}
                    <input type="text" id="address" placeholder="Address" />
                  </div>

                  <div className="input-group">
                    {formErrors.industry && (
                      <span className="error-message">
                        {formErrors.industry}
                      </span>
                    )}
                    <select
                      value={selectedIndustry}
                      onChange={(e) => setSelectedIndustry(e.target.value)}
                      className={`dropdown-input ${
                        selectedIndustry ? "has-value" : ""
                      }`}
                    >
                      <option value="" disabled>
                        Select Industry
                      </option>
                      {industries.map((industry, index) => (
                        <option key={index} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group">
                    <input
                      type="website"
                      id="website"
                      placeholder="Website/Linkedin Page (Optional)"
                    />
                  </div>
                </form>
              </div>

              <div className="form-section">
                <h2>Personal Contact Details</h2>
                <form>
                  <div className="input-group">
                    {formErrors.fullName && (
                      <span className="error-message">
                        {formErrors.fullName}
                      </span>
                    )}
                    <input type="text" id="fullName" placeholder="Full Name" />
                  </div>

                  <div className="input-group">
                    {duplicateEmailError && (
                      <span className="error-message">
                        {duplicateEmailError}
                      </span>
                    )}
                    {formErrors.contactEmail && (
                      <span className="error-message">
                        {formErrors.contactEmail}
                      </span>
                    )}
                    <input
                      type="text"
                      id="contactEmail"
                      placeholder="Personal Email"
                    />
                  </div>

                  <div className="input-group">
                    {formErrors.contactPhone && (
                      <span className="error-message">
                        {formErrors.contactPhone}
                      </span>
                    )}
                    <input
                      type="text"
                      id="contactPhone"
                      placeholder="Personal Phone Number"
                    />
                  </div>

                  <div className="text-center">
                    <button
                      onClick={handleSubmit}
                      className="submit-button mt-4"
                      disabled={loading} // Disable button while loading
                    >
                      {loading ? "Submitting..." : "Submit"}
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

        {isModalOpen && submittedData && (
          <div className="modal-overlay" role="dialog">
            <div className="modal-content">
              <h2>Thank you, {submittedData.username}!</h2>
              <p>
                We've received your application for{" "}
                <strong>{submittedData.company.name}</strong> in{" "}
                <strong>{submittedData.industry}</strong>.
              </p>
              <p>
                We will contact you at <strong>{submittedData.email}</strong>{" "}
                soon.
              </p>
              <button className="close-button" onClick={handleCloseModal}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ApplicationPage;