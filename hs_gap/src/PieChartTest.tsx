import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import PieChart from "./Component/PieChart";
import "./css/OverallHomepage.css";

const data = [
  { name: "Category 1", value: 10, link: "/category1" }, 
  { name: "Category 2", value: 20, link: "/category2" },
  { name: "Category 3", value: 30, link: "/category3" },
  { name: "Category 4", value: 15, link: "/category4" },
  { name: "Category 5", value: 25, link: "/category5" },
];

const OverallHomepage: React.FC = () => {
  return (
    <>
      <PieChart width={500} height={500} data={data} />
    </>
  );
};

export default OverallHomepage;
