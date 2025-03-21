import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  MemoryRouter,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";
import "@testing-library/jest-dom";
import ImprovementDetailPage from "../ImprovementDetailPage";
import userEvent from "@testing-library/user-event";
import { API_BASE_URL } from "../data/url";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
  useLocation: jest.fn(),
  useParams: jest.fn(),
}));

describe("ImprovementDetailPage", () => {
  const mockNavigate = jest.fn();
  let mockSessionStorage: Record<string, string> = {};

  beforeEach(() => {
    // Clear mocks and storage
    jest.clearAllMocks();
    mockSessionStorage = {
      user: JSON.stringify({ username: "AdminUser" }),
      token: "valid-token-123",
    };

    // Mock sessionStorage methods
    Storage.prototype.getItem = jest.fn(
      (key: string) => mockSessionStorage[key]
    );
    Storage.prototype.removeItem = jest.fn((key: string) => {
      delete mockSessionStorage[key];
    });

    // Mock router hooks
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useParams as jest.Mock).mockReturnValue({ categoryName: "test-category" });
    (useLocation as jest.Mock).mockReturnValue({
      state: {
        ruleId: "1.1",
        companyId: "100",
        clientId: "200",
        categoryId: "300",
      },
    });

    // Mock API responses
    global.fetch = jest
      .fn()
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([{ id: 1, actionDescription: "Existing Action" }]),
        })
      )
      .mockImplementationOnce((url: string) => {
        // Verify token for navigation back
        if (url.includes("/submit")) {
          const token = mockSessionStorage.token;
          if (!token || token !== "valid-token-123") {
            return Promise.reject(new Error("Invalid token"));
          }
          return Promise.resolve({
            ok: true,
            text: () => Promise.resolve("Success"),
          });
        }
        return Promise.reject(new Error("Invalid API call"));
      });
  });

  test("renders user name and improvement actions", async () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    // Verify user name
    expect(screen.getByText("AdminUser")).toBeInTheDocument();

    // Wait for API data to load
    await waitFor(() => {
      expect(screen.getByText("Improvement Action")).toBeInTheDocument();
    });
  });

  test("allows editing improvement action", async () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    const textArea = await screen.findByRole("textbox");
    fireEvent.change(textArea, { target: { value: "Updated Action" } });
    expect(textArea).toHaveValue("Updated Action");
  });

  test("saves improvement action and navigates back", async () => {
    // ✅ 1. Add missing reportId to location state
    (useLocation as jest.Mock).mockReturnValue({
      state: {
        ruleId: "1.1",
        companyId: "100",
        clientId: "200",
        categoryId: "300",
        reportId: "500", // Add missing reportId
        pointTitle: "Test Point", // Add if your component needs it
      },
    });

    // ✅ 2. Mock the API calls in correct order
    global.fetch = jest
      .fn()
      // First call - GET initial data
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([
              {
                id: 1,
                actionDescription: "Existing Action",
                category: { name: "Test Category" },
                point: { title: "Test Point" },
              },
            ]),
        })
      )
      // Second call - POST submission
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve("Success"),
        })
      );

    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    // ✅ 3. Wait for initial data load
    await waitFor(() => {
      expect(screen.getByText("Existing Action")).toBeInTheDocument();
    });

    // ✅ 4. Use userEvent for more realistic interactions
    const textarea = await screen.findByPlaceholderText(
      "Enter a new improvement action to append to the existing one..."
    );
    await userEvent.type(textarea, "Updated Action");

    // ✅ 5. Ensure save button is enabled and clickable
    const saveButton = await screen.findByRole("button", { name: /Save/i });
    await userEvent.click(saveButton);

    // ✅ 6. Verify both API calls were made
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(global.fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/api/improvement/submit`,
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            Authorization: "Bearer valid-token-123",
          }),
        })
      );
    });

    // ✅ 7. Verify navigation
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("navigates back when clicking back button", () => {
    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Back/i }));
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("logs out and navigates to login page", async () => {
    const sessionStorageSpy = jest.spyOn(Storage.prototype, "removeItem");

    render(
      <MemoryRouter>
        <ImprovementDetailPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /AdminUser/i }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Logout/i })).toBeVisible();
    });

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    await waitFor(() => {
      expect(sessionStorageSpy).toHaveBeenCalledWith("user");
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });
});
