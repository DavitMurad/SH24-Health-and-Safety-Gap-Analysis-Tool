// AdminCategories.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import { FaUserCircle } from "react-icons/fa";
import "./css/AdminCategories.css";

import CategoryList from "./Component/CategoryList";
import EvaluationTable from "./Component/EvaluationTable";
import { categories, evaluations } from "./data/evaluationData";

interface User {
  username: string;
  email: string;
}

interface Company {
  name: string,
  slug: string,

}

interface Report {
  title: string,

}

interface Category {
  id: number;
  categoryName: string;
  slug: string;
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
  const [companyReport, setCompanyReport] = useState<CompanyReport | null>(null);
  const [categoryReport, setCategoryReport] = useState<CategoryReport | null>(null);
  const [cats, setCategories] = useState<Category[]>([]);
  const [score, setScore] = useState<number>();
  const { slug } = useParams();
  const counter = 0;

  useEffect(() => {
      const token = sessionStorage.getItem("token");
      console.log("Token being sent:", token);
  
      if (!token) {
        console.error("No token found in session storage");
        return;
      }
  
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

   useEffect(() => {
            console.log("Extracted slug:", slug);
            if (slug) {
              fetch(`http://localhost:8080/api/companyreports/${slug}`)
                .then(response => response.json())
                .then(data => setCompanyReport(data))
                .catch(error => console.error('Error fetching category:', error));
            }
          }, [slug]); 

          useEffect(() => {
            console.log("Extracted slug:", slug);
            if (slug) {
              fetch(`http://localhost:8080/api/companyreports/${companyReport?.company.slug}/${currentCategory.slug}/score`)
                .then(response => response.json())
                .then(data => setScore(data))
                .catch(error => console.error('Error fetching category:', error));
            }
          }, [slug]); 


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


  const changeRating = async () => {
    const response = await fetch('http://localhost:8080/api/companyreport/${slug}/${currentCategory.slug}/score', {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify({ score }),
  });
  };

  // Current category state
  const [currentCategory, setCurrentCategory] = useState<Category>(cats[counter]);

  useEffect(() => {
    console.log("Extracted slug:", slug);
    if (slug) {
      fetch(`http://localhost:8080/api/companyreports/${companyReport?.company?.name}/${currentCategory?.slug}`)
        .then(response => response.json())
        .then(data => setCategoryReport(data))
        .catch(error => console.error('Error fetching category:', error));
    }
  }, [slug]); 

  // Rating selections state (per category: rowId -> rating string)
  const [ratingSelections, setRatingSelections] = useState<{
    [category: string]: { [rowId: number]: string };
  }>({});

  // Handle rating change for the current category
  const handleRatingChange = (rowId: number, rating: string) => {
    setRatingSelections((prev) => {
      const categoryRatings = prev[counter] || {};
      return { ...prev, [counter]: { ...categoryRatings, [rowId]: rating } };
    });
  };
 
  // Get the current category's evaluation points and ratings
  const evaluationPoints = evaluations[counter];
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
            {user?.username || "Guest"}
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

    </>
  );
};

export default AdminCategories;
