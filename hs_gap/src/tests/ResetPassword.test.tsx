import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ResetPassword from "../ResetPassword";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useSearchParams: () => [new URLSearchParams({ token: "valid-token" })], // Mock token parameter
}));

describe("ResetPassword", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test("renders the reset password form correctly", () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    expect(screen.getAllByText("Reset Password")[0]).toBeInTheDocument();
    expect(screen.getByLabelText("New Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /reset password/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to login/i })
    ).toBeInTheDocument();
  });

  test("displays an error if the token is missing", async () => {
    // Mock `useSearchParams` to return an empty token
    jest.spyOn(require("react-router-dom"), "useSearchParams").mockReturnValue([
      new URLSearchParams(), // No token in URL
    ]);

    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    // Wait for the error message to appear
    await waitFor(() => {
      expect(
        screen.getByText("Invalid or expired reset link.")
      ).toBeInTheDocument();
    });
  });

  test("displays an error when password fields are empty", async () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /reset password/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Please fill in both password fields.")
      ).toBeInTheDocument();
    });
  });

  test("displays an error when passwords do not match", async () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("New Password"), {
      target: { value: "password123" },
    });

    fireEvent.change(screen.getByLabelText("Confirm Password"), {
      target: { value: "password456" },
    });

    fireEvent.click(screen.getByRole("button", { name: /reset password/i }));

    await waitFor(() => {
      expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
    });
  });

  test("validates password format (letters and numbers, min 6 characters)", async () => {
    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("New Password"), {
      target: { value: "abc" },
    });

    fireEvent.change(screen.getByLabelText("Confirm Password"), {
      target: { value: "abc" },
    });

    fireEvent.click(screen.getByRole("button", { name: /reset password/i }));

    await waitFor(() => {
      expect(
        screen.getByText(
          "Password must be at least 6 characters, with letters and numbers."
        )
      ).toBeInTheDocument();
    });
  });

  test("sends a valid request and handles success response", async () => {
    jest.useFakeTimers(); // Enables manual control over timers

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({ message: "Password reset successfully!" }),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("New Password"), {
      target: { value: "password123" },
    });

    fireEvent.change(screen.getByLabelText("Confirm Password"), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /reset password/i }));

    // Ensure success message is displayed
    await waitFor(() => {
      expect(
        screen.getByText("Password reset successfully! Redirecting...")
      ).toBeInTheDocument();
    });

    // Simulate waiting for the 3-second redirect
    jest.advanceTimersByTime(3000);

    // Ensure `useNavigate()` was called
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });

    jest.useRealTimers(); // Restore normal timers
  });

  test("handles server errors and displays an error message", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        json: () =>
          Promise.resolve({ error: "Failed to reset password. Try again." }),
      })
    ) as jest.Mock;

    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("New Password"), {
      target: { value: "password123" },
    });

    fireEvent.change(screen.getByLabelText("Confirm Password"), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /reset password/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Failed to reset password. Try again.")
      ).toBeInTheDocument();
    });
  });

  test("disables the submit button while loading", async () => {
    global.fetch = jest.fn(() => new Promise(() => {})) as jest.Mock; // Mock fetch with a pending promise

    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("New Password"), {
      target: { value: "password123" },
    });

    fireEvent.change(screen.getByLabelText("Confirm Password"), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /reset password/i }));

    expect(
      screen.getByRole("button", { name: /resetting.../i })
    ).toBeDisabled();
  });
});
