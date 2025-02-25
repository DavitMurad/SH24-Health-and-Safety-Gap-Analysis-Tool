import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Navbar from "../Component/Navbar";

describe("Navbar Component", () => {
  test("renders the navbar with logo and title", () => {
    render(<Navbar />);

    expect(screen.getByRole("navigation")).toBeInTheDocument();

    const logo = screen.getByAltText("Logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/image/Logo.png");
    expect(logo).toHaveAttribute("height", "50");

    expect(
      screen.getByText("Health & Safety Gap Analysis")
    ).toBeInTheDocument();

    const logoLink = screen.getByRole("link");
    expect(logoLink).toHaveAttribute("href", "https://gordon-foley.com/");
  });
});
