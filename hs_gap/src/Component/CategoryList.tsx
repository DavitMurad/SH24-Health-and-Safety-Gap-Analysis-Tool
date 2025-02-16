// CategoryList.tsx
import React from "react";
import "../css/AdminCategories.css";

import type { Category } from "../AdminCategories";
import type { Point } from "../AdminCategories";

interface CategoryListProps {
  categories: Category[];
  currentCategory: Category;
  onSelectCategory: (category: Category) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ categories, currentCategory, onSelectCategory }) => {
  return (
    <div className="admin-categories-left">
      <h2 className="categories-header">Categories</h2>
      <ul className="categories-list">
        {categories.map((category, index) => (
          <li
            key={index}
            className={`category-item ${currentCategory === category ? "active" : ""}`}
            onClick={() => onSelectCategory(category)}
          >
            {category.categoryName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryList;
