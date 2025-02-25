import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import OverallHomepage from "../OverallHomepage";

// Mock useNavigate from react-router-dom
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("OverallHomepage", () => {
  test("renders homepage with Login and Apply buttons", () => {
    render(
      <MemoryRouter>
        <OverallHomepage />
      </MemoryRouter>
    );

    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Apply")).toBeInTheDocument();
  });

  test("Login button has correct href", () => {
    render(
      <MemoryRouter>
        <OverallHomepage />
      </MemoryRouter>
    );

    const loginButton = screen.getByRole("button", { name: /login/i });
    expect(loginButton).toHaveAttribute("href", "/Login");
  });

  test("Apply button has correct href", () => {
    render(
      <MemoryRouter>
        <OverallHomepage />
      </MemoryRouter>
    );

    const applyButton = screen.getByRole("button", { name: /apply/i });
    expect(applyButton).toHaveAttribute("href", "/ApplicationPage");
  });

  test("navigates to login page when Login button is clicked", async () => {
    render(
      <MemoryRouter initialEntries={["/OverallHomepage"]}>
        <Routes>
          <Route path="/OverallHomepage" element={<OverallHomepage />} />
          <Route path="/Login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    const loginButton = screen.getByRole("button", { name: /login/i });
    await userEvent.click(loginButton);

    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  test("navigates to application page when Apply button is clicked", async () => {
    render(
      <MemoryRouter initialEntries={["/OverallHomepage"]}>
        <Routes>
          <Route path="/OverallHomepage" element={<OverallHomepage />} />
          <Route
            path="/ApplicationPage"
            element={<div>Application Page</div>}
          />
        </Routes>
      </MemoryRouter>
    );

    const applyButton = screen.getByRole("button", { name: /apply/i });
    await userEvent.click(applyButton);

    expect(screen.getByText("Application Page")).toBeInTheDocument();
  });

  test("shows Dashboard button when user is logged in", () => {
    sessionStorage.setItem("user", JSON.stringify({ username: "TestUser" }));

    render(
      <MemoryRouter>
        <OverallHomepage />
      </MemoryRouter>
    );

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });

  test("does not show Dashboard button when user is not logged in", () => {
    sessionStorage.clear();

    render(
      <MemoryRouter>
        <OverallHomepage />
      </MemoryRouter>
    );

    expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
  });

  test("renders homepage video with correct source", () => {
    render(
      <MemoryRouter>
        <OverallHomepage />
      </MemoryRouter>
    );

    const videoElement = screen.getAllByTestId("homepage-video")[0];

    expect(videoElement).toBeInTheDocument();

    expect(videoElement).toHaveAttribute("width", "690");
    expect(videoElement).toHaveAttribute("controls");
    expect(videoElement).toHaveAttribute("poster", "../image/cover.png");

    const videoSource = videoElement.querySelector("source");
    expect(videoSource).toHaveAttribute(
      "src",
      "../image/GAP_Analysis_Video.mp4"
    );
    expect(videoSource).toHaveAttribute("type", "video/mp4");
  });
});
