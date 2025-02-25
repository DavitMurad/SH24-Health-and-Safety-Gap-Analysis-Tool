import React from "react";
import "../css/Loader.css"; 

// interface LoaderProps {
//     logo: string; // Path to the company logo
//   }
  
//   const Loader: React.FC<LoaderProps> = ({ logo }) => {
//     return (
//       <div className="loader-overlay"> {/* Transparent overlay */}
//         <img src={logo} alt="Company Logo" className="loader-logo" />
//         <p className="loading-text">Loading...</p>
//       </div>
//     );
//   };
  
const Loader: React.FC = () => {
    return (
      <div className="loader-overlay">
        <div className="spinner"></div> {/* Circular Loader */}
        <p className="loading-text">Loading...</p>
      </div>
    );
  };
  export default Loader;