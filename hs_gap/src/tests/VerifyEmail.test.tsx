import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import VerifyEmail from "../VerifyEmail";

// ✅ Mock `useNavigate`
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => {
  const actualRouter = jest.requireActual("react-router-dom");
  return {
    ...actualRouter,
    useNavigate: () => mockNavigate,
    useSearchParams: jest.fn(),
  };
});

describe("VerifyEmail", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("successfully verifies email when a valid token is used", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([
      new URLSearchParams({
        token: "validToken123",
      }),
    ]);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    render(
      <MemoryRouter>
        <VerifyEmail />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText(
          /Email verified successfully! We will review your application and get back to you soon./i
        )
      ).toBeInTheDocument()
    );
  });

  test("redirects to 'Invalid verification link.' if no token is provided", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([new URLSearchParams()]); // No token provided

    render(
      <MemoryRouter>
        <VerifyEmail />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText(/Invalid verification link./i)
      ).toBeInTheDocument()
    );
  });

  test("shows an error message when an invalid or expired token is used", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([
      new URLSearchParams({
        token: "invalidToken",
      }),
    ]);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      text: async () => "Invalid or expired token.",
    });

    render(
      <MemoryRouter>
        <VerifyEmail />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText(/Verification failed: Invalid or expired token./i)
      ).toBeInTheDocument()
    );
  });

  test("closes modal and navigates to the homepage when clicking the button", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([
      new URLSearchParams({
        token: "validToken123",
      }),
    ]);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    render(
      <MemoryRouter>
        <VerifyEmail />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText(
          /Email verified successfully! We will review your application and get back to you soon./i
        )
      ).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Go to Home Page/i }));

    expect(mockNavigate).toHaveBeenCalledWith("/OverallHomepage");
  });
});
