import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CategoryList from "../Component/CategoryList";

describe("CategoryList Component", () => {
  const mockCategories = ["Category 1", "Category 2", "Category 3"];
  const mockOnSelectCategory = jest.fn();
  const currentCategory = "Category 2";

  test("renders category list correctly", () => {
    render(
      <CategoryList
        categories={mockCategories}
        currentCategory={currentCategory}
        onSelectCategory={mockOnSelectCategory}
      />
    );

    mockCategories.forEach((category) => {
      expect(screen.getByText(category)).toBeInTheDocument();
    });
  });

  test("highlights the currently selected category", () => {
    render(
      <CategoryList
        categories={mockCategories}
        currentCategory={currentCategory}
        onSelectCategory={mockOnSelectCategory}
      />
    );

    const activeCategory = screen.getByText(currentCategory);
    expect(activeCategory).toHaveClass("active");
  });

  test("calls onSelectCategory when a category is clicked", () => {
    render(
      <CategoryList
        categories={mockCategories}
        currentCategory={currentCategory}
        onSelectCategory={mockOnSelectCategory}
      />
    );

    fireEvent.click(screen.getByText("Category 1"));

    expect(mockOnSelectCategory).toHaveBeenCalledWith("Category 1");
  });
});
