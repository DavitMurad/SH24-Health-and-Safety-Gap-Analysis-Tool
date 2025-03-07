// // AdminCategories.tsx
// import React, { useEffect, useState } from "react";
// import { useNavigate, Link, useParams, useLocation } from "react-router-dom";
// import Navbar from "./Component/Navbar";
// import { FaUserCircle } from "react-icons/fa";
// import "./css/AdminCategories.css";

// import CategoryList from "./Component/CategoryList";
// import EvaluationTable from "./Component/EvaluationTable";
// import { categories, evaluations } from "./data/evaluationData";
// import { List } from "echarts";

// interface Company {
//   name: string,
//   slug: string,
//   id: number,

// }

// interface Report {
//   title: string,
//   id: number,

// }

// export interface Category {
//   id: number;
//   categoryName: string;
//   slug: string;
//   questions: Array<Point>
// }
// export interface User {
//   username: string;
//   email: string;
//   id: number;
// }

// interface CompanyReport {
//   company: Company,
//   report: Report,
//   slug: string,
// };

// interface CategoryReport {
//   company: Company,
//   report: Report,
//   category: Category,
//   score: number,
// }

// export interface Point{
//   title: string,
//   id: number
// }

// const ratingValues: { [key: string]: number } = {
//   exceptional: 5,
//   good: 4,
//   basic: 3,
//   "needs-improvement": 2,
//   unsatisfactory: 1,
// };

// const slugs: { [key: string]: string} = {
//   "H&S Policy": "policy",
//     "H&S Management": "management",
//     "H&S Documented System": "documentedsystem",
//     "H&S Meetings": "meetings",
//     "H&S Performance Measurement": "performancemeasurement",
//     "H&S Committee & Representatives": "committeerepresentatives",
//     "H&S Incident Investigation Process": "investigationprocess",
//     "H&S Incident Reporting Process": "incidentreporting",
//     "H&S Training Plan": "trainingplan",
//     "Risk Management Process": "riskmanagementprocess",
//     "H&S Audit & Inspection Process": "auditinspectionprocess",
//     "H&S Improvement Planning": "improvementprocess",
// };

// const flippedRatingValues: { [key: number]: string } = {
//   5: "exceptional",
//   4: "good",
//   3: "basic",
//   2: "needs-improvement",
//   1: "unsatisfactory",
// };

// const AdminCategories: React.FC = () => {
//   // User authentication state
//   const [user, setUser] = useState<{ id:number; username: string; role: string } | null>(null);
//   const navigate = useNavigate();
//   const [company, setCompany] = useState<Company | null>(null);
//   const [report, setReport] = useState<Report | null>(null);
//   const [point, setPoint] = useState<Point | null>(null);
//   const [categoryReport, setCategoryReport] = useState<CategoryReport | null>(null);
//   const [cats, setCategories] = useState<Category[]>([]);
//   const [questions, setQuestions] = useState<Point[]>([]);
//   const [score, setScore] = useState<number>(0);
//   const [results, setResults] = useState<number[]>(); //get a list of all the results for a particular category
//   const [category, setCategory] = useState<Category | null>(null);
//   const [currentCategory, setCurrentCategory] = useState<string>("H&S Policy");
//   const location = useLocation();
//   const {companyId, reportId} = location.state || {};

//   useEffect(() => {
//     const token = sessionStorage.getItem("token");
//     const storedUser = sessionStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     } else {
//       navigate("/login"); // Redirect to login if user is not found
//     }
//   }, [navigate]);

//   useEffect(() => {
//       const token = sessionStorage.getItem("token");
//       console.log("Token being sent:", token);

//       if (!token) {
//         console.error("No token found in session storage");
//         return;
//       }
//       //Get list of all categories from backend
//       fetch("http://localhost:8080/api/categories", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       })
//         .then((response) => {
//           if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//           }
//           return response.json();
//         })
//         .then((data) => setCategories(data))
//         .catch((error) => console.error("Error fetching categories:", error));
//     }, [sessionStorage.getItem("token")]); // Ensure updates on token change

//     useEffect(() => {
//       const token = sessionStorage.getItem("token");
//       console.log("Token being sent:", token);

//       if (!token) {
//         console.error("No token found in session storage");
//         return;
//       }
//             console.log("Extracted slug:", companyId);
//             if (companyId) {
//               fetch(`http://localhost:8080/api/companies/find/${companyId}`, {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//                 },
//               })
//           useEffect(() => {
//             console.log("Extracted slug:", catSlug);
//             if (catSlug) {
//               fetch(`http://localhost:8080/api/categories/${catSlug}`)
//                 .then(response => response.json())
//                 .then(data => setCategory(data))
//                 .catch(error => console.error('Error fetching category:', error));
//             }
//           }, []);

//           useEffect(() => {
//             console.log("Extracted slug:", companySlug);
//             if (companySlug) {
//               fetch(`http://localhost:8080/api/companies/${companySlug}`)
//                 .then(response => response.json())
//                 .then(data => setCompany(data))
//                 .catch(error => console.error('Error fetching company:', error));
//             }}, [sessionStorage.getItem("token")]);

//           //get the report that this is for
//           useEffect(() => {
//             const token = sessionStorage.getItem("token");
//       console.log("Token being sent:", token);

//       if (!token) {
//         console.error("No token found in session storage");
//         return;
//       }
//             console.log("Extracted slug:", reportId);
//             if (reportId) {
//               fetch(`http://localhost:8080/api/companyreports/reports/${reportId}`, {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//                 },
//               })
//                 .then(response => response.json())
//                 .then(data => setReport(data))
//                 .catch(error => console.error('Error fetching report:', error));
//             }
//           }, []);

//           useEffect(() => {
//             const token = sessionStorage.getItem("token");
//       console.log("Token being sent:", token);

//       if (!token) {
//         console.error("No token found in session storage");
//         return;
//       }
//             console.log("Extracted slug:", slugs[currentCategory]);
//             if (currentCategory) {
//               let slug = slugs[currentCategory]
//               fetch(`http://localhost:8080/api/categories/${slug}`, {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//                 },
//               })
//                 .then(response => response.json())
//                 .then(data => setCategory(data))
//                 .catch(error => console.error('Error fetching report:', error));
//             }
//           }, []);

//           /*
//           //Gets the list of associated questions for this category
//           useEffect(() => {
//             console.log("Extracted slug:", currentCategory.slug;
//             if (currentCategory?.slug) {
//               fetch(`http://localhost:8080/api/categories/${category?.id}/questions`)
//                 .then(response => response.json())
//                 .then(data => setQuestions(data))
//                 .catch(error => console.error('Error fetching category:', error));
//             }
//           }, []);
//           */

// //Gets the list of scores for the current category  (should be in the same order as the questions above)
// useEffect(() => {
//   const token = sessionStorage.getItem("token");
//       console.log("Token being sent:", token);

//       if (!token) {
//         console.error("No token found in session storage");
//         return;
//       }
//   console.log("Extracted slug:",);
//   fetch(`http://localhost:8080/api/point/1/${companyId}/${reportId}/${slugs[currentCategory]}/scores`, {
//   headers: {
//   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//   },
//     })
//       .then(response => response.json())
//       .then(data => setResults(data))
//       .catch(error => console.error('Error fetching report:', error));
// }, []);

//   //get the user
//   useEffect(() => {
//     const storedUser = sessionStorage.getItem("user");
//     if (!storedUser) {
//       navigate("/login");
//       return;
//     }
//     setUser(JSON.parse(storedUser));
//   }, [navigate]);

//   //when the window is fully loaded, any previously submitted scores should be loaded and visible
//   useEffect(() => {
//     loadScores();
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   //this uses the list of questions and scores to find out previous scores for each questions
//   const loadScores = () =>{
//     console.log(results);
//     let counter = 0;
//     for (var question of questions){
//       if (results != null){
//         handleRatingChange(question.title, flippedRatingValues[results[counter]]);
//       }
//         counter ++;
//     }
//   };

//   //this function should execute when the submit button is pressed
//   //the current selections for the buttons is sent as data
//   const submitChanges = async () => {
//     console.log("Sending changes");
//     const token = sessionStorage.getItem("token");
//       console.log("Token being sent:", token);

//       if (!token) {
//         console.error("No token found in session storage");
//         return;
//       }
//       console.log("ratingselections type");
//       console.log(typeof(ratingSelections));
//     const response = await fetch(`http://localhost:8080/api/point/1/${companyId}/${reportId}/${slugs[currentCategory]}`, {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json",
//       },

//       body: JSON.stringify(ratingSelections),
//   });
//   }

//   // Rating selections state (per category: rowId -> rating string)
//   const [ratingSelections, setRatingSelections] = useState<{

//     [category: string]: { [rowId: string]: string };
//   }>({});

//   // Handle rating change for the current category
//   const handleRatingChange = async (rowId: string, rating: string) => {
//     setRatingSelections((prev) => {
//       const categoryRatings = prev[currentCategory] || {};
//       return { ...prev, [currentCategory]: { ...categoryRatings, [rowId]: rating } };
//     });
//   };

//   // Get the current category's evaluation points and ratings
//   const evaluationPoints = evaluations[currentCategory];
//   const currentRatings = ratingSelections[currentCategory] || {};

//   // Compute totals per rating type for the current category
//   const ratingTotals: { [key: string]: number } = {
//     exceptional: 0,
//     good: 0,
//     basic: 0,
//     "needs-improvement": 0,
//     unsatisfactory: 0,
//   };

//   Object.values(currentRatings).forEach((rating) => {
//     ratingTotals[rating] += 1;
//   });

//   const overallTotal = Object.values(currentRatings).reduce(
//     (sum, rating) => sum + ratingValues[rating],
//     0
//   );

//   return (
//     <>
//       {/* Navbar */}
//       <div className="navbar">
//         <Navbar />
//         <div className="dropdown dropdown-auto-left">
//           <button className="dropdown-btn">
//             <FaUserCircle size={20} className="user-icon-margin" />
//             {user?.username || "Admin"}
//           </button>
//           <div className="dropdown-content">
//             <Link className="dropdown-item" to="/OverallHomepage">
//               Home Page
//             </Link>
//             <Link className="dropdown-item" to="/DashboardPage">
//               Dashboard
//             </Link>
//             <button className="dropdown-item" onClick={handleLogout}>
//               Logout
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="admin-categories-container">
//         <CategoryList
//           categories={categories}
//           currentCategory={currentCategory}
//           onSelectCategory={setCurrentCategory}
//         />
//       <EvaluationTable
//   currentCategory={currentCategory}
//   evaluationPoints={evaluationPoints}
//   ratingSelections={currentRatings}
//   onRatingChange={handleRatingChange}
//   ratingTotals={ratingTotals}
//   overallTotal={overallTotal}
//   submitChanges={submitChanges}
//   user={user} // Pass user
//   category={category} // Pass category
// />
//       </div>
//     </>
//   );
// };

// export default AdminCategories;
import React, { useEffect, useState } from "react";
import { useNavigate, Link, useLocation, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { FaUserCircle } from "react-icons/fa";
import "./css/AdminCategories.css";
import CategoryList from "./Component/CategoryList";
import EvaluationTable from "./Component/EvaluationTable";

interface Company {
  name: string;
  slug: string;
  id: number;
}

interface Report {
  title: string;
  id: number;
}

export interface Category {
  id: number;
  categoryName: string;
  slug: string;
  questions: Point[];
}

export interface User {
  username: string;
  email: string;
  id: number;
}

export interface Point {
  title: string;
  id: number;
}
const ratingValues: { [key: string]: number } = {
  exceptional: 5,
  good: 4,
  basic: 3,
  "needs-improvement": 2,
  unsatisfactory: 1,
};

const flippedRatingValues: { [key: number]: string } = {
  5: "exceptional",
  4: "good",
  3: "basic",
  2: "needs-improvement",
  1: "unsatisfactory",
};

const AdminCategories: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const [company, setCompany] = useState<Company | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [adminScores, setAdminScores] = useState<{ [pointId: number]: string }>(
    {}
  );

  const location = useLocation();
  const { companyId, reportId } = location.state || {};
  const { companyName } = useParams();
  const decodedCompanyName = decodeURIComponent(companyName || "");
  const evaluationPoints = category?.questions || [];
  

  // Fetch user data
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  // Fetch all categories and set default category
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:8080/api/categories", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
        setCategory(data.length > 0 ? data[0] : null); // Set first category by default
      })
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token || !category?.id || !user?.id) return;

    const url = `http://localhost:8080/api/point/${user.id}/${companyId}/${reportId}/${category.id}/scores`;

    console.log("🔹 Fetching scores from:", url);

    fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`❌ Error fetching scores: ${response.status}`);
        }
        return response.json();
      })
      .then((fetchedScores: Record<number, number>) => {
        // ✅ Ensure numbers are used for keys
        console.log("✅ Raw Scores from Backend:", fetchedScores);

        // Create a mapping from **actual UI Point IDs** to their scores
        const mappedScores: { [key: number]: string } = {};

        if (category?.questions) {
          category.questions.forEach((point) => {
            const score = fetchedScores[point.id]; // ✅ Use correct ID from UI
            if (score !== undefined) {
              mappedScores[point.id] =
                flippedRatingValues[score] || "unsatisfactory";
            } else {
              console.warn(
                `⚠️ No score found for point ID ${point.id} → Assigning default.`
              );
              mappedScores[point.id] = ""; // Default to empty selection if no prior score
            }
          });
        }

        console.log("✅ Mapped Scores for UI:", mappedScores);
        setAdminScores(mappedScores);
      })
      .catch((error) => {
        console.error("❌ Error fetching scores:", error.message);
        setAdminScores({});
      });
  }, [user?.id, companyId, reportId, category?.id, category?.questions]);

  // Handle score selection
  const handleRatingChange = (pointId: number, rating: string) => {
    setAdminScores((prevScores) => ({
      ...prevScores,
      [pointId]: rating,
    }));
  };

  const submitChanges = async () => {
    console.log("🔹 Sending score submission request...");

    const token = sessionStorage.getItem("token");
    if (!token) {
      console.error("❌ No token found in session storage.");
      return;
    }

    if (!category?.id) {
      console.error("❌ Category ID is undefined.");
      return;
    }

    // 🔹 Convert rating strings to numbers, set missing scores as 0
    const convertedScores: { [pointId: number]: number } = {};
    Object.entries(adminScores).forEach(([pointId, rating]) => {
      const numericPointId = Number(pointId);
      if (!isNaN(numericPointId) && numericPointId > 0) {
        convertedScores[numericPointId] = ratingValues[rating] || 0; // 🔹 Default missing scores to 0
      } else {
        console.warn(
          "⚠️ Invalid pointId detected:",
          pointId,
          rating,
          "→ Assigning default 0."
        );
        convertedScores[0] = 0; // 🔹 Assign 0 if invalid
      }
    });

    console.log(
      "✅ Cleaned Scores to Submit:",
      JSON.stringify(convertedScores, null, 2)
    );

    const url = `http://localhost:8080/api/point/${user?.id}/${companyId}/${reportId}/${category.id}/submit`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(convertedScores),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(
          `❌ Failed to submit scores: ${response.status} - ${errorText}`
        );
      } else {
        console.log("✅ Scores submitted successfully!");
      }
    } catch (error) {
      console.error("❌ Error storing scores:", error);
    }
  };

  return (
    <>
      <h2 className="evaluation-title">
        Evaluation: {category?.categoryName || "Select a Category"} for{" "}
        {decodedCompanyName}
      </h2>

      <div className="admin-categories-container">
        <CategoryList
          categories={categories.map((cat) => cat.categoryName)}
          currentCategory={category?.categoryName || ""}
          onSelectCategory={(selected) => {
            const selectedCategory = categories.find(
              (cat) => cat.categoryName === selected
            );
            setCategory(selectedCategory || null);
          }}
        />

        <EvaluationTable
          currentCategory={category?.categoryName || ""}
          evaluationPoints={category?.questions || []}
          adminScores={adminScores}
          onScoreChange={handleRatingChange}
          onSubmit={submitChanges}
          user={user}
          category={category} 
          companyId={companyId || -1}
        />
      </div>
    </>
  );
};

export default AdminCategories;
