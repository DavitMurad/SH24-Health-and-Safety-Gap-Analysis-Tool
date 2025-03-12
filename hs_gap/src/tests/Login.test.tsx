import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import Login from "../Login";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
}));

describe("Login", () => {
  beforeEach(() => {
    sessionStorage.clear(); // Ensure session storage is empty before each test
  });

  test("render login page elements properly", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    expect(screen.getByText("Home Page")).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  test("Home Page button right direct to OverallHomepage", async () => {
    render(
      <MemoryRouter initialEntries={["/Login"]}>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/OverallHomepage" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    const homepageButton = screen.getByText(/home page/i);
    await userEvent.click(homepageButton);

    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });

  test("Apply links to right application page", async () => {
    render(
      <MemoryRouter initialEntries={["/Login"]}>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route
            path="/ApplicationPage"
            element={<div>Application Page</div>}
          />
        </Routes>
      </MemoryRouter>
    );

    const applyButton = screen.getByRole("link", { name: /apply/i });
    await userEvent.click(applyButton);

    expect(screen.getByText("Application Page")).toBeInTheDocument();
  });

  test("allow users to input email and password", async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    expect(emailInput).toHaveValue("test@example.com");
    expect(passwordInput).toHaveValue("password123");
  });

  test("identify improper email or wrong password", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    ) as jest.Mock;

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    await userEvent.type(emailInput, "wrong@example.com");
    await userEvent.type(passwordInput, "wrongpassword");
    await userEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText("Invalid email or password")).toBeInTheDocument();
    });
  });

  test("stores user in sessionStorage and redirects on successful login", async () => {
    const mockUser = {
      username: "TestUser",
      role: "USER",
      companyId: 6,
      token: "fakeToken123",
    };

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockUser),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter initialEntries={["/Login"]}>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/DashboardPage" element={<div>Dashboard Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");
    await userEvent.click(loginButton);

    await waitFor(() => {
      expect(JSON.parse(sessionStorage.getItem("user") || "{}")).toEqual({
        username: "TestUser",
        role: "USER",
        companyId: 6,
      });

      expect(sessionStorage.getItem("token")).toBe("fakeToken123");

      expect(screen.getByText("Welcome Back TestUser!")).toBeInTheDocument();
    });
  });

  test("redirects admin users to AdminHomePage", async () => {
    const mockAdminUser = {
      username: "AdminUser",
      role: "ADMIN",
      companyId: 6,
    };

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockAdminUser),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter initialEntries={["/Login"]}>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/AdminHomePage" element={<div>Admin Home Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    await userEvent.type(emailInput, "admin@example.com");
    await userEvent.type(passwordInput, "adminpassword");
    await userEvent.click(loginButton);

    await waitFor(() => {
      expect(sessionStorage.getItem("user")).toEqual(
        JSON.stringify(mockAdminUser)
      );
      expect(screen.getByText("Welcome Back AdminUser!")).toBeInTheDocument();
    });
  });
});
