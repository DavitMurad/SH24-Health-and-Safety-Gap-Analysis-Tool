import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import "./css/PolicyPage.css";
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

interface Category {
  id: number;
  categoryName: string;
  slug: string;
}

function CategoryPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState<Category | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (slug) {
      fetch(`http://localhost:8080/api/categories/${slug}`)
        .then(response => response.json())
        .then(data => {
          setCategory(data);
          setSelectedCategory(data.slug);  // Set the selected category based on the slug
        })
        .catch(error => console.error('Error fetching category:', error));
    }
  }, [slug]);

  const categories = [
    "Policy",
    "Management",
    "Documented System",
    "Meetings",
    "Performance Measurement",
    "Committee & Representatives",
    "Investigation Process",
    "Incident Reporting",
    "Training Plan",
    "Risk Management Process",
    "Audit & Inspection Process",
    "Improvement Plan"
  ];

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

      <div><a className="back-arrow" href="/DashboardPage"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="black" className="bi bi-arrow-left" viewBox="0 0 16 16">
        <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
      </svg></a>
        <div className="category-name">{category?.categoryName}</div>
      </div>

      <div className="client-categories-container">
        <div className="client-categories-left">
          <h2 className="client-categories-header">Categories</h2>
          <ul className="client-categories-list">
            {/* List Categories */}
            {categories.map((categoryName, index) => (
              <li
                key={index}
                className={`client-category-item ${selectedCategory === categoryName.toLowerCase() ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedCategory(categoryName.toLowerCase()); // Set the selected category
                  navigate(`/categories/${categoryName.toLowerCase()}`);
                }}
              >
                {categoryName}
              </li>
            ))}
          </ul>
        </div>

        <div className="client-categories-right">
          <h2 className="client-category-right-header">Evaluation: {category?.categoryName}</h2>
          <div className="client-rating-header">
            <span className="client-rating-label">Evaluation Point</span>
            <span className="client-rating-label">Exceptional Compliance (Score 5)</span>
            <span className="client-rating-label">Good Compliance (Score 4)</span>
            <span className="client-rating-label">Basic Compliance (Score 3)</span>
            <span className="client-rating-label">Needs Improvement (Score 2)</span>
            <span className="client-rating-label">Unsatisfactory (Score 1)</span>
            <span className="client-rating-label">Evidence By</span>
            <span className="client-rating-label">Improvement Action</span>
          </div>

          {/* Sample Table Rows */}
          <div className="client-rating-row">
          <div className="client-rating-description">1.1 The organisation has a valid written health and safety policy in place, signed within 12 months, and distributed to all employees.</div>
          
          <div className="client-rating-cell exceptional">5</div>
          <div className="client-rating-cell good"></div>
          <div className="client-rating-cell basic"></div>
          <div className="client-rating-cell needs-improvement"></div>
          <div className="client-rating-cell unsatisfactory"></div>
          <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          
          <div className="client-rating-row">
            <div className="client-rating-description">1.2 The organisation understands its responsibilities for H&S towards employees, customers, visitors, and members of the public and this is made clear within the written health and safety policy.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good">4</div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.3 The organisation regards the health and safety of employees as an important business objective and this is made clear within the written health and safety policy.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic">3</div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.4 The organisation is committed to continuous improvement in health and safety (reducing the number of injuries, cases of work-related ill health, and absences from work and accidental loss) and this is made clear within the written health and safety policy.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement">2</div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.5 A named Director or Senior Manager has been given overall responsibility for implementing & reviewing the health and safety policy. This is defined within the written health and safety policy.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory">1</div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.6 The organisation includes a commitment to ensuring that all employees are competent to do their jobs safely and without risks to health and this is made clear within the written health and safety policy.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement">2</div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.7 The organisation encourages the involvement of employees and safety representatives in the health and safety effort, this is made clear within the written health and safety policy.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic">3</div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.8 The organisation has detailed the key persons responsible for health and safety within the organisation and this is made clear within the overall written health and safety policy documentation.</div>
            <div className="client-rating-cell exceptional"></div>
            <div className="client-rating-cell good">4</div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="client-rating-row">
            <div className="client-rating-description">1.9 The organisation has detailed the arrangements for the management of health and safety in practice within a documented health and safety management system.</div>
            <div className="client-rating-cell exceptional">5</div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
            <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

          <div className="rating-row">
            <div className="client-rating-description">1.10 The organisation reviews its health and safety policy on a regular basis and this can be demonstrated.</div>
            <div className="client-rating-cell exceptional">5</div>
            <div className="client-rating-cell good"></div>
            <div className="client-rating-cell basic"></div>
            <div className="client-rating-cell needs-improvement"></div>
            <div className="client-rating-cell unsatisfactory"></div>
            <div className="client-rating-cell evidence">
              <button className="btn evidence-btn">View</button>
          </div>
          <div className="client-rating-cell summary">
            <button className="btn improvement-btn">View</button>
          </div>
        </div>

        </div>
      </div>
    </>
  );
}

export default CategoryPage;
