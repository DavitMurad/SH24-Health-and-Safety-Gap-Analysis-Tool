import React, { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import Navbar from "./Component/Navbar";
import "./css/UserGraphSummary.css";
import { API_BASE_URL, API_ENDPOINTS, buildApiUrl } from './data/url';

// Import Recharts components
import {
  PieChart,
  Pie,
  Tooltip as RechartsTooltip,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Define interfaces
interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

interface CategoryScore {
  categoryName: string;
  totalScore: number;
  scores: {
    exceptional: number;
    good: number;
    basic: number;
    needsImprovement: number;
    unsatisfactory: number;
    total: number;
  };
  improvementActions: Array<{
    elementNumber: string;
    gapElementDescription: string;
    improvementAction: string;
  }>;
}

const UserGraphSummary: React.FC = () => {
  // State variables
  const [user, setUser] = useState<User | null>(null);
  const [categoryScores, setCategoryScores] = useState<CategoryScore[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasReport, setHasReport] = useState<boolean>(false);
  const [companyId, setCompanyId] = useState<number | null>(null);
  const { reportId } = useParams<{ reportId: string }>();

  
  const navigate = useNavigate();

  // Authentication check and retrieve user
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser) as User;
      if (parsedUser.role !== "CLIENT") {
        navigate(parsedUser.role === "ADMIN" ? "/AdminHomePage" : "/login");
        return;
      }
      
      setUser(parsedUser);
      fetchUserCompany(parsedUser.id);
    } catch (error) {
      console.error("Error parsing user data:", error);
      sessionStorage.clear();
      navigate("/login");
    }
  }, [navigate]);

  // Fetch the user's company
  const fetchUserCompany = async (userId: number) => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/client/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user's company");
      }

      const userData = await response.json();
      
      // Assuming the API returns user data with company information
      if (userData.company && userData.company.id) {
        setCompanyId(userData.company.id);
        fetchCategoryScores(userData.company.id);
      } else {
        setIsLoading(false);
        setError("No company associated with user");
      }
    } catch (error) {
      console.error("Error fetching user's company:", error);
      setIsLoading(false);
      setError("Failed to load company data");
    }
  };

  // Fetch category scores
  const fetchCategoryScores = async (compId: number) => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/categories/details/${compId}/${reportId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch category scores");
      }

      const data = await response.json();
      
      if (data && data.length > 0) {
        setCategoryScores(data);
        setHasReport(true);
      } else {
        setHasReport(false);
      }
    } catch (error) {
      console.error("Error fetching category scores:", error);
      setError("Failed to load report data");
    } finally {
      setIsLoading(false);
    }
  };

  // Prepare data for the donut chart
  const prepareDonutChartData = () => {
    if (!categoryScores.length) return [];
    
    // Count the occurrences of each score type across all categories
    let exceptional = 0;
    let good = 0;
    let basic = 0;
    let needsImprovement = 0;
    let unsatisfactory = 0;
    
    categoryScores.forEach(category => {
      // Get actual point counts from the scores object
      exceptional += Math.round(category.scores.exceptional / 5); // 5 points each
      good += Math.round(category.scores.good / 4); // 4 points each
      basic += Math.round(category.scores.basic / 3); // 3 points each
      needsImprovement += Math.round(category.scores.needsImprovement / 2); // 2 points each
      unsatisfactory += Math.round(category.scores.unsatisfactory / 1); // 1 point each
    });
    
    // Create data array with properly formatted names
    return [
      { id: "exceptional", name: "Exceptional", value: exceptional || 0, score: 5 },
      { id: "good", name: "Good Compliance", value: good || 0, score: 4 },
      { id: "basic", name: "Basic Compliance", value: basic || 0, score: 3 },
      { id: "needs", name: "Needs Improvement", value: needsImprovement || 0, score: 2 },
      { id: "unsatisfactory", name: "Unsatisfactory", value: unsatisfactory || 0, score: 1 }
    ].filter(item => item.value > 0); // Only include non-zero values
  };

  // Prepare data for the bar chart
  const prepareBarChartData = () => {
    return categoryScores.map(category => ({
      category: category.categoryName,
      score: category.totalScore
    }));
  };

  // Chart colors - updated to match scoring system
  const pieColors = [
    "#006400", // Dark green for Exceptional (5)
    "#4caf50", // Kelly green for Good Compliance (4)
    "#8bc34a", // Light green for Basic Compliance (3)
    "#ff9800", // Orange for Needs Improvement (2)
    "#f44336"  // Red for Unsatisfactory (1)
  ];

  // Event handlers
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="user-graph-summary-page">
        <div className="navbar">
          <Navbar />
          <div className="dropdown">
            <button className="dropdown-btn">{user?.username || "Guest"}</button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/OverallHomepage">Home Page</Link>
              <Link className="dropdown-item" to="/PastSummaries">Past Summaries</Link>
              <button className="dropdown-item" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
        <div className="loading-container">
          <p>Loading data...</p>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="user-graph-summary-page">
        <div className="navbar">
          <Navbar />
          <div className="dropdown">
            <button className="dropdown-btn">{user?.username || "Guest"}</button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/OverallHomepage">Home Page</Link>
              <Link className="dropdown-item" to="/PastSummaries">Past Summaries</Link>
              <button className="dropdown-item" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
        <div className="error-container">
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  // Render no report state
  if (!hasReport) {
    return (
      <div className="user-graph-summary-page">
        <div className="navbar">
          <Navbar />
          <div className="dropdown">
            <button className="dropdown-btn">{user?.username || "Guest"}</button>
            <div className="dropdown-content">
              <Link className="dropdown-item" to="/OverallHomepage">Home Page</Link>
              <Link className="dropdown-item" to="/PastSummaries">Past Summaries</Link>
              <button className="dropdown-item" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
        
        <div className="back-button-container">
          <button className="back-button" onClick={handleBack}>&larr; Back</button>
        </div>
        
        <div className="no-report-message">
          <h2>No Report Available</h2>
          <p>A compliance report has not been completed for your company yet.</p>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const donutData = prepareDonutChartData();
  const barData = prepareBarChartData();

  // Create custom legend payload and filter items based on donutData, then cast as any
  const customLegendPayload = ([
    { value: 'Exceptional (5)', type: 'rect', color: '#006400' },
    { value: 'Good Compliance (4)', type: 'rect', color: '#4caf50' },
    { value: 'Basic Compliance (3)', type: 'rect', color: '#8bc34a' },
    { value: 'Needs Improvement (2)', type: 'rect', color: '#ff9800' },
    { value: 'Unsatisfactory (1)', type: 'rect', color: '#f44336' }
  ].filter(item => {
    const categoryName = item.value.split(' (')[0];
    return donutData.some(d => d.name === categoryName);
  }));

  return (
    <div className="user-graph-summary-page">
      {/* Navbar */}
      <div className="navbar">
        <Navbar />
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

      {/* Back Button */}
      <div className="back-button-container">
        <button className="back-button" onClick={handleBack}>
          &larr; Back
        </button>
      </div>

      {/* Page Heading */}
      <div className="welcome-heading">
        Performance Dashboard for {user?.username || "Guest"}
      </div>

      {/* Charts Container */}
      <div className="charts-container">
        {/* Donut Chart */}
        <div className="chart-section">
          <h2>Score Distribution</h2>
          <div className="donut-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
                <Pie
                  data={donutData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  labelLine={true}
                  label={({ name, value, x, y, midAngle }) => (
                    <g>
                      <text
                        x={x}
                        y={y}
                        fill="#333"
                        textAnchor={midAngle < 270 && midAngle > 90 ? "end" : "start"}
                        dominantBaseline="central"
                      >
                        {name} ({value})
                      </text>
                    </g>
                  )}
                >
                  {donutData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={pieColors[index % pieColors.length]}
                      className={`${entry.name.toLowerCase().replace(' ', '-')}-color`}
                    />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value, name) => [value, name]} />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom"
                  align="center"
                  wrapperStyle={{ paddingTop: "20px" }}
                  payload={customLegendPayload as any} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="chart-section">
          <h2>Category Performance</h2>
          <div className="bar-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 20, right: 30, left: 40, bottom: 120 }} // Increased bottom margin
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="category" 
                  angle={-45} 
                  textAnchor="end" 
                  height={140} // Further increased height
                  interval={0}
                  tick={{ fontSize: 11, dy: 20 }} // Moved labels further down
                />
                <YAxis 
                  label={{ 
                    value: 'Score', 
                    angle: -90, 
                    position: 'insideLeft',
                    offset: -15, // Move the label closer to the axis
                    style: { textAnchor: 'middle' } 
                  }} 
                  domain={[0, 50]} // Max score is 50
                  ticks={[0, 10, 20, 30, 40, 50]}
                />
                <RechartsTooltip 
                  formatter={(value) => [`${value} / 50`, 'Score']}
                  cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
                />
                <Legend 
                  verticalAlign="top" 
                  height={36}
                  formatter={(value) => `Score`} // Hide the actual legend text
                  wrapperStyle={{ visibility: 'hidden' }} // Hide the entire legend
                />
                <Bar 
                  dataKey="score" 
                  fill="#2196f3"
                  animationDuration={1000} 
                  animationEasing="ease-in-out"
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserGraphSummary;
