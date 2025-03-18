// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import { categories, evaluations } from './data/evaluationData';
// import Navbar from "./Component/Navbar";
// import "./css/OverallHomepage.css";
// import "./css/PolicyPage.css";

// interface Category {
//   id: number;
//   categoryName: string;
//   slug: string;
// }

// function CategoryPage() {
//   const { slug } = useParams();
//   const [category, setCategory] = useState<Category | null>(null);
//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const navigate = useNavigate();

//   // Normalize the slugs: Remove "H&S", any special characters like "&", and handle specific cases
//   const normalizeSlug = (slug: string) => {

//     const normalized = slug
//       .replace(/^h&s/i, '')
//       .replace(/&/g, '')
//       .replace(/\s+/g, '')
//       .toLowerCase();

//     // Handle specific cases
//     const exceptions: { [key: string]: string } = {
//       'improvementplanning': 'improvementplan',
//       'incidentreportingprocess': 'incidentreporting',
//       'incidentinvestigationprocess': 'investigationprocess',
//     };

//     return exceptions[normalized] || normalized;
//   };

//   useEffect(() => {
//     if (slug) {
//       // Normalize the current slug from the URL
//       const normalizedSlug = normalizeSlug(slug);

//       // Find the category name in categories and normalize the name as well
//       const matchingCategory = categories.find((category) => {
//         const normalizedCategory = normalizeSlug(category);
//         return normalizedCategory === normalizedSlug;
//       });

//       if (matchingCategory) {
//         setCategory({ id: 1, categoryName: matchingCategory, slug: matchingCategory.toLowerCase() });
//       }
//     }
//   }, [slug]);

//   const selectedEvaluations = evaluations[category?.categoryName || ''] || [];

//   return (
//     <>
//       <div className="navbar">
//         <Navbar />
//         <div className="d-flex">
//           <Link className="btn apply-btn" to="/OverallHomepage" role="button">
//             Home Page
//           </Link>
//         </div>
//       </div>

//       <div><a className="back-arrow" href="/DashboardPage"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="black" className="bi bi-arrow-left" viewBox="0 0 16 16">
//         <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
//       </svg></a>
//         <div className="category-name">{category?.categoryName}</div>
//       </div>

//       <div className="client-categories-container">
//         <div className="client-categories-left">
//           <h2 className="client-categories-header">Categories</h2>
//           <ul className="client-categories-list">
//             {/* List Categories */}
//             {categories.map((categoryName, index) => {
//               // Normalize category name when clicked
//               const categorySlug = normalizeSlug(categoryName);
//               return (
//                 <li
//                   key={index}
//                   className={`client-category-item ${selectedCategory === categorySlug ? 'selected' : ''}`}
//                   onClick={() => {
//                     setSelectedCategory(categorySlug); // Set the selected category
//                     navigate(`/categories/${categorySlug}`); // Navigate to the normalized category page
//                   }}
//                 >
//                   {categoryName}
//                 </li>
//               );
//             })}
//           </ul>
//         </div>

//         <div className="client-categories-right">
//           <h2 className="client-category-right-header">Evaluation: {category?.categoryName}</h2>
//           <div className="client-rating-header">
//             <span className="client-rating-label">Evaluation Point</span>
//             <span className="client-rating-label">Exceptional Compliance (Score 5)</span>
//             <span className="client-rating-label">Good Compliance (Score 4)</span>
//             <span className="client-rating-label">Basic Compliance (Score 3)</span>
//             <span className="client-rating-label">Needs Improvement (Score 2)</span>
//             <span className="client-rating-label">Unsatisfactory (Score 1)</span>
//             <span className="client-rating-label">Evidence By</span>
//             <span className="client-rating-label">Improvement Action</span>
//           </div>

//           {/* Render Evaluation Points dynamically */}
//           {selectedEvaluations.map((point, index) => (
//             <div key={index} className="client-rating-row">
//               <div className="client-rating-description">{point.title}</div>
//               <div className="client-rating-cell exceptional">5</div>
//               <div className="client-rating-cell good"></div>
//               <div className="client-rating-cell basic"></div>
//               <div className="client-rating-cell needs-improvement"></div>
//               <div className="client-rating-cell unsatisfactory"></div>
//               <div className="client-rating-cell evidence">
//                 <Link to={`/view-evidence/${category?.slug}/${point.id}`} className="btn evidence-btn">
//                   View
//                 </Link>
//               </div>
//               <div className="client-rating-cell summary">
//               <Link to={`/view-improvement-action/${category?.slug}/${point.id}`} className="btn improvement-btn">
//                   View
//               </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default CategoryPage;
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "./Component/Navbar";
import "./css/CategoryPage.css";

interface User {
  companyId: number;
  username: string; // ✅ Added username to fix the error
}

interface Category {
  categoryId: number;
  categoryName: string;
  points: EvaluationPoint[];
}

interface EvaluationPoint {
  pointId: number;
  title: string;
  overallPointScore: number;
  evidence: any[];
  improvementActions: any[];
}

const CategoryPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryData, setCategoryData] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get user data from session storage
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    if (!user?.companyId) {
      setError("❌ No Company ID found. Please log in.");
      navigate("/login");
      return;
    }

    const fetchCategoryData = async () => {
      setLoading(true);
      const token = sessionStorage.getItem("token");

      try {
        const response = await fetch(
          `http://localhost:8080/api/unified/categories-with-details/${user.companyId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data: Category[] = await response.json();
        setCategories(data);

        // If slug is provided, find matching category
        if (slug) {
          const categoryMatch = data.find(
            (cat) => normalizeCategoryName(cat.categoryName) === slug
          );

          if (categoryMatch) {
            setCategoryData(categoryMatch);
            setSelectedCategory(
              normalizeCategoryName(categoryMatch.categoryName)
            );
          } else if (data.length > 0) {
            // If no match but categories exist, select the first one
            setCategoryData(data[0]);
            setSelectedCategory(normalizeCategoryName(data[0].categoryName));
          } else {
            throw new Error("❌ No categories available");
          }
        } else if (data.length > 0) {
          // If no slug provided, select the first category
          setCategoryData(data[0]);
          setSelectedCategory(normalizeCategoryName(data[0].categoryName));
        } else {
          throw new Error("❌ No categories available");
        }

        setLoading(false);
      } catch (error: any) {
        console.error("❌ Error fetching category data:", error.message);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchCategoryData();
  }, [slug, user, navigate]);

  // Function to handle logout ✅
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  // Function to handle category selection without navigation
  const handleCategorySelect = (category: Category) => {
    setCategoryData(category);
    setSelectedCategory(normalizeCategoryName(category.categoryName));
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <>
      <div className="navbar">
        <Navbar />
        <div className="dropdown-container">
          <div className="dropdown">
            <button className="dropdown-btn">
              {user?.username || "Guest"}
            </button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/DashboardPage">
                Dashboard
              </Link>
              <Link className="dropdown-item" to="/PastSummaries">
                Past Summaries
              </Link>
              <button className="dropdown-item" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="category-name-container">
        <a className="back-arrow" href="/DashboardPage">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="50"
            height="50"
            fill="black"
            className="bi bi-arrow-left"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"
            />
          </svg>
        </a>
        <div className="category-name">{categoryData?.categoryName}</div>
      </div>

      <div className="client-categories-container">
        <div className="client-categories-left">
          <h2 className="client-categories-header">Categories</h2>
          <ul className="client-categories-list">
            {categories.map((cat, index) => {
              const categorySlug = normalizeCategoryName(cat.categoryName);
              return (
                <li
                  key={index}
                  className={`client-category-item ${
                    selectedCategory === categorySlug ? "selected" : ""
                  }`}
                  onClick={() => handleCategorySelect(cat)}
                >
                  {cat.categoryName}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="client-categories-right">
          <h2 className="client-category-right-header">
            Evaluation: {categoryData?.categoryName || "Unknown Category"}
          </h2>
          <div className="client-rating-header">
            <span className="client-rating-label">Evaluation Point</span>
            <span className="client-rating-label">
              Exceptional Compliance (Score 5)
            </span>
            <span className="client-rating-label">
              Good Compliance (Score 4)
            </span>
            <span className="client-rating-label">
              Basic Compliance (Score 3)
            </span>
            <span className="client-rating-label">
              Needs Improvement (Score 2)
            </span>
            <span className="client-rating-label">
              Unsatisfactory (Score 1)
            </span>
            <span className="client-rating-label">View Evidence</span>
            <span className="client-rating-label">View Improvement Action</span>
          </div>

          {/* Render Evaluation Points */}
          {categoryData?.points.map((point, index) => (
            <div key={index} className="client-rating-row">
              <div className="client-rating-description">{point.title}</div>

              <div className="client-rating-cell exceptional">
                {point.overallPointScore === 5 ? "5" : ""}
              </div>
              <div className="client-rating-cell good">
                {point.overallPointScore === 4 ? "4" : ""}
              </div>
              <div className="client-rating-cell basic">
                {point.overallPointScore === 3 ? "3" : ""}
              </div>
              <div className="client-rating-cell needs-improvement">
                {point.overallPointScore === 2 ? "2" : ""}
              </div>
              <div className="client-rating-cell unsatisfactory">
                {point.overallPointScore === 1 ? "1" : ""}
              </div>

              <div className="client-rating-cell evidence">
                {point.evidence.length > 0 ? (
                  <Link
                    to={`/view-evidence/${selectedCategory}/${point.pointId}`}
                    className="btn evidence-btn"
                  >
                    View
                  </Link>
                ) : (
                  "N/A"
                )}
              </div>

              <div className="client-rating-cell summary">
                {point.improvementActions.length > 0 ? (
                  <Link
                    to={`/view-improvement-action/${selectedCategory}/${point.pointId}`}
                    className="btn improvement-btn"
                  >
                    View
                  </Link>
                ) : (
                  "N/A"
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// Normalize category names for URL slugs
const normalizeCategoryName = (name: string) =>
  name.replace(/\s+/g, "-").toLowerCase();

export default CategoryPage;
