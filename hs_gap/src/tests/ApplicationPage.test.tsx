import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import ApplicationPage from "../ApplicationPage";

describe("ApplicationPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders application page elements (except select industry)", () => {
    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Interested in partnering with us/i)
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Company Name")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Company Email (Optional)")
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Address")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Website/Linkedin Page (Optional)")
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Full Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Personal Email")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Personal Phone Number")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  test("render select industry dropdown menu right", async () => {
    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    const industryDropdown = screen.getByRole("combobox");
    expect(industryDropdown).toBeInTheDocument();
    expect(industryDropdown).toHaveValue("");

    const expectedIndustries = [
      "Technology (IT & Software)",
      "Healthcare & Biotech",
      "Finance & Banking",
      "Retail & E-commerce",
      "Manufacturing & Industrial",
      "Energy & Utilities",
      "Construction & Real Estate",
      "Transportation & Logistics",
      "Education & Research",
      "Entertainment & Media",
      "Agriculture & Food Industry",
      "Government & Public Services",
      "Other",
    ];

    expectedIndustries.forEach((industry) => {
      expect(
        screen.getByRole("option", { name: industry })
      ).toBeInTheDocument();
    });
  });

  test("user can input text to the form", async () => {
    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    await userEvent.type(
      screen.getByPlaceholderText("Company Name"),
      "Test Company"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Company Email (Optional)"),
      "company@example.com"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Phone Number"),
      "1234567890"
    );
    await userEvent.type(screen.getByPlaceholderText("Address"), "123 Main St");
    await userEvent.type(
      screen.getByPlaceholderText("Website/Linkedin Page (Optional)"),
      "http://test.com"
    );
    await userEvent.type(screen.getByPlaceholderText("Full Name"), "John Doe");
    await userEvent.type(
      screen.getByPlaceholderText("Personal Email"),
      "john@example.com"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Personal Phone Number"),
      "9876543210"
    );

    expect(screen.getByPlaceholderText("Company Name")).toHaveValue(
      "Test Company"
    );
    expect(screen.getByPlaceholderText("Company Email (Optional)")).toHaveValue(
      "company@example.com"
    );
    expect(screen.getByPlaceholderText("Phone Number")).toHaveValue(
      "1234567890"
    );
    expect(screen.getByPlaceholderText("Address")).toHaveValue("123 Main St");
    expect(
      screen.getByPlaceholderText("Website/Linkedin Page (Optional)")
    ).toHaveValue("http://test.com");
    expect(screen.getByPlaceholderText("Full Name")).toHaveValue("John Doe");
    expect(screen.getByPlaceholderText("Personal Email")).toHaveValue(
      "john@example.com"
    );
    expect(screen.getByPlaceholderText("Personal Phone Number")).toHaveValue(
      "9876543210"
    );
  });

  test("user can choose from industry dropdown menu", async () => {
    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    const industryDropdown = screen.getByRole("combobox");

    expect(industryDropdown).toHaveValue("");

    await userEvent.selectOptions(
      industryDropdown,
      "Technology (IT & Software)"
    );

    expect(industryDropdown).toHaveValue("Technology (IT & Software)");
  });

  test("make sure all necessary field are filled", async () => {
    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: /submit/i });
    await userEvent.click(submitButton);
    const emailErrors = screen.getAllByText("Enter a valid email address");
    const phonenumberErrors = screen.getAllByText("Enter a valid phone number");

    await waitFor(() => {
      expect(screen.getByText("Company name is required")).toBeInTheDocument();
      expect(emailErrors.length).toBe(2);
      expect(phonenumberErrors.length).toBe(2);
      expect(screen.getByText("Address is required")).toBeInTheDocument();
      expect(screen.getByText("Please select an industry")).toBeInTheDocument();
      expect(screen.getByText("Full name is required")).toBeInTheDocument();
    });
  });

  test("test same email addresses are used", async () => {
    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        json: () =>
          Promise.resolve({
            error: "Email is already in use",
            email: "company@example.com",
          }),
      })
    );

    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    await userEvent.type(
      screen.getByPlaceholderText("Company Name"),
      "Test Company"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Phone Number"),
      "1234567890"
    );
    await userEvent.type(screen.getByPlaceholderText("Address"), "123 Test St");
    await userEvent.selectOptions(
      screen.getByRole("combobox"),
      "Technology (IT & Software)"
    );
    await userEvent.type(screen.getByPlaceholderText("Full Name"), "John Doe");
    await userEvent.type(
      screen.getByPlaceholderText("Personal Email"),
      "john@example.com"
    );

    await userEvent.type(
      screen.getByPlaceholderText("Company Email (Optional)"),
      "company@example.com"
    );

    const submitButton = screen.getByRole("button", { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      const errorMessages = screen.getAllByText(/already registered/i);
      expect(errorMessages.length).toBeGreaterThan(0);
    });
  });

  test("messages are shown when successfully registered", async () => {
    const mockResponse = {
      client: {
        username: "John Doe",
        company: { name: "Test Company" },
        industry: "Technology (IT & Software)",
        email: "john@example.com",
      },
    };

    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      })
    );

    render(
      <MemoryRouter>
        <ApplicationPage />
      </MemoryRouter>
    );

    await userEvent.type(
      screen.getByPlaceholderText("Company Name"),
      "Test Company"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Phone Number"),
      "1234567890"
    );
    await userEvent.type(screen.getByPlaceholderText("Address"), "123 Main St");
    await userEvent.selectOptions(
      screen.getByRole("combobox"),
      "Technology (IT & Software)"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Website/Linkedin Page (Optional)"),
      "http://test.com"
    );
    await userEvent.type(screen.getByPlaceholderText("Full Name"), "John Doe");
    await userEvent.type(
      screen.getByPlaceholderText("Personal Email"),
      "john@example.com"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Personal Phone Number"),
      "9876543210"
    );

    const submitButton = screen.getByRole("button", { name: /submit/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      const modal = screen.getByRole("dialog");

      expect(modal).toHaveTextContent(/Thank you, John Doe!/i);
      expect(modal).toHaveTextContent(/Test Company/i);
      expect(modal).toHaveTextContent(/Technology \(IT & Software\)/i);
      expect(modal).toHaveTextContent(/john@example.com/i);
    });
  });
});
