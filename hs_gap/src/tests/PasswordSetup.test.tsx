import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import PasswordSetup from "../PasswordSetup";
import { API_BASE_URL } from "../data/url";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => {
  const actualRouter = jest.requireActual("react-router-dom");
  return {
    ...actualRouter,
    useNavigate: () => mockNavigate,
    useSearchParams: jest.fn(),
  };
});

describe("PasswordSetup", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders Password Setup page correctly", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([
      new URLSearchParams({ token: "randomUniqueToken123" }),
    ]);

    render(
      <MemoryRouter>
        <PasswordSetup />
      </MemoryRouter>
    );

    expect(screen.getByText(/Set Up Your Password/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Set Password/i })
    ).toBeInTheDocument();
  });

  test("displays error when no token is provided", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([new URLSearchParams()]);

    render(
      <MemoryRouter>
        <PasswordSetup />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/New Password/i), {
      target: { value: "Password1!" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "Password1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Set Password/i }));

    await waitFor(() =>
      expect(screen.getByText(/Invalid or expired token./i)).toBeInTheDocument()
    );
  });

  test("successfully submits form with a valid dynamic token", async () => {
    const { useSearchParams } = require("react-router-dom");

    useSearchParams.mockReturnValue([
      new URLSearchParams({ token: "mockValidToken123" }),
    ]);

    Object.defineProperty(window, "location", {
      value: {
        search: "?token=mockValidToken123",
      },
      writable: true,
    });

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: "Success" }),
    });

    render(
      <MemoryRouter>
        <PasswordSetup />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/New Password/i), {
      target: { value: "ValidPass1!" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "ValidPass1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Set Password/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/api/auth/setup-password`,
        expect.objectContaining({
          body: JSON.stringify({
            email: "test@example.com",
            password: "ValidPass1!",
            token: "mockValidToken123",
          }),
        })
      );
    });

    await waitFor(() => {
      expect(
        screen.getByText(/Password Set Successfully!/i)
      ).toBeInTheDocument();
    });
  });

  test("shows an error message on failed submission with invalid token", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([
      new URLSearchParams({
        token: "invalidTokenXYZ",
      }),
    ]);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      text: async () => "Invalid or expired token.",
    });

    render(
      <MemoryRouter>
        <PasswordSetup />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/New Password/i), {
      target: { value: "Password1!" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "Password1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Set Password/i }));

    await waitFor(() =>
      expect(screen.getByText(/Invalid or expired token./i)).toBeInTheDocument()
    );
  });

  test("redirects to login when clicking 'Go to Login' in modal", async () => {
    const { useSearchParams } = require("react-router-dom");
    useSearchParams.mockReturnValue([
      new URLSearchParams({
        token: "validDynamicToken123",
      }),
    ]);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    render(
      <MemoryRouter>
        <PasswordSetup />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/New Password/i), {
      target: { value: "Password1!" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "Password1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Set Password/i }));

    await waitFor(() =>
      expect(
        screen.getByText(/Password Set Successfully!/i)
      ).toBeInTheDocument()
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Go to Login/i })
      ).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Go to Login/i }));

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
