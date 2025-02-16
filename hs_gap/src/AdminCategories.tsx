// AdminCategories.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { FaUserCircle } from "react-icons/fa";
import "./css/AdminCategories.css";

import CategoryList from "./Component/CategoryList";
import EvaluationTable from "./Component/EvaluationTable";
import { categories, evaluations } from "./data/evaluationData";
import { List } from "echarts";

interface User {
  username: string;
  email: string;
  id: number;
}

interface Company {
  name: string,
  slug: string,
  id: number,

}

interface Report {
  title: string,
  id: number,

}

export interface Category {
  id: number;
  categoryName: string;
  slug: string;
  questions: Array<Point>
}

interface CompanyReport {
  company: Company,
  report: Report,
  slug: string,
};

interface CategoryReport {
  company: Company,
  report: Report,
  category: Category,
  score: number,
}

export interface Point{
  title: string,
  id: number
}

interface PointCategoryReport {
  company: Company,
  report: Report,
  category: Category,
  point: Point,
  result: number,
}

const ratingValues: { [key: string]: number } = {
  exceptional: 5,
  good: 4,
  basic: 3,
  "needs-improvement": 2,
  unsatisfactory: 1,
};

const AdminCategories: React.FC = () => {
  // User authentication state
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const [company, setCompany] = useState<Company | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [categoryReport, setCategoryReport] = useState<CategoryReport | null>(null);
  const [cats, setCategories] = useState<Category[]>([]);
  const [questions, setQuestions] = useState<Point[]>([]);
  const [score, setScore] = useState<number>();
  const [results, setResults] = useState<number>(); //get a list of all the results for a particular category
  const counter = 0;

  var  { userId, companySlug, reportId, catSlug } = useParams();


  // [userId, companySlug, reportId, catSlug] = slug?.split("/");


  //user.id = userId;

  useEffect(() => {
      const token = sessionStorage.getItem("token");
      console.log("Token being sent:", token);
  
      if (!token) {
        console.error("No token found in session storage");
        return;
      }

      //Get list of all categories from backend
      fetch("http://localhost:8080/api/categories", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => setCategories(data))
        .catch((error) => console.error("Error fetching categories:", error));
    }, [sessionStorage.getItem("token")]); // Ensure updates on token change

    //Get information from backend about the current category using the slug which has been passed as a parameter to this page
          useEffect(() => {
            console.log("Extracted slug:", catSlug);
            if (catSlug) {
              fetch(`http://localhost:8080/api/categories/${catSlug}`)
                .then(response => response.json())
                .then(data => setCurrentCategory(data))
                .catch(error => console.error('Error fetching category:', error));
            }
          }, []); 

          useEffect(() => {
            console.log("Extracted slug:", companySlug);
            if (companySlug) {
              fetch(`http://localhost:8080/api/companies/${companySlug}`)
                .then(response => response.json())
                .then(data => setCompany(data))
                .catch(error => console.error('Error fetching company:', error));
            }
          }, []); 

          useEffect(() => {
            console.log("Extracted slug:", reportId);
            if (reportId) {
              fetch(`http://localhost:8080/api/reports/${reportId}`)
                .then(response => response.json())
                .then(data => setReport(data))
                .catch(error => console.error('Error fetching report:', error));
            }
          }, []); 
          
          //Gets the list of associated questions for this category
          useEffect(() => {
            console.log("Extracted slug:", currentCategory?.id);
            if (currentCategory?.id) {
              fetch(`http://localhost:8080/api/categories/${currentCategory?.id}/questions`)
                .then(response => response.json())
                .then(data => setQuestions(data))
                .catch(error => console.error('Error fetching category:', error));
            }
          }, []); 

          //Gets the list of scores for the current category
          useEffect(() => {
            console.log("Extracted slug:",);
              fetch(`http://localhost:8080/api/${user?.id}/${company?.id}/${report?.id}/${currentCategory?.id}/scores`)
                .then(response => response.json())
                .then(data => setResults(data))
                .catch(error => console.error('Error fetching category:', error));
          }, []); 

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Current category state
  const [currentCategory, setCurrentCategory] = useState<Category>(cats[counter]);


  // Rating selections state (per category: rowId -> rating string)
  const [ratingSelections, setRatingSelections] = useState<{
    [category: string]: { [rowId: string]: string };
  }>({});

  // Handle rating change for the current category
  const handleRatingChange = async (rowId: number, rating: string) => {
    const response = await fetch("http://localhost:8080/api/${user.id}/${company.id}/${report.id}/${currentCategory.id}/${point.id}/${rating}", {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      
      body: JSON.stringify({ rating }),
  });
    setRatingSelections((prev) => {
      const categoryRatings = prev[counter] || {};
      return { ...prev, [counter]: { ...categoryRatings, [rowId]: rating } };
    });
  };

  // Get the current category's evaluation points and ratings
  //const evaluationPoints = evaluations[counter];
  const currentRatings = ratingSelections[counter] || {};

  // Compute totals per rating type for the current category
  const ratingTotals: { [key: string]: number } = {
    exceptional: 0,
    good: 0,
    basic: 0,
    "needs-improvement": 0,
    unsatisfactory: 0,
  };

  Object.values(currentRatings).forEach((rating) => {
    ratingTotals[rating] += ratingValues[rating];
  });

  const overallTotal = Object.values(currentRatings).reduce(
    (sum, rating) => sum + ratingValues[rating],
    0
  );

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
        <div className="dropdown dropdown-auto-left">
          <button className="dropdown-btn">
            <FaUserCircle size={20} className="user-icon-margin" />
            {user?.username || "Admin"}
          </button>
          <div className="dropdown-content">
            <Link className="dropdown-item" to="/OverallHomepage">
              Home Page
            </Link>
            <Link className="dropdown-item" to="/DashboardPage">
              Dashboard
            </Link>
            <button className="dropdown-item" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="admin-categories-container">
        <CategoryList
          categories={cats}
          currentCategory={currentCategory}
          onSelectCategory={setCurrentCategory}
        />
        <EvaluationTable
          currentCategory={currentCategory}
          evaluationPoints={questions}
          ratingSelections={currentRatings}
          onRatingChange={handleRatingChange}
          ratingTotals={ratingTotals}
          overallTotal={overallTotal}
        />
      </div>
    </>
  );
};

export default AdminCategories;

