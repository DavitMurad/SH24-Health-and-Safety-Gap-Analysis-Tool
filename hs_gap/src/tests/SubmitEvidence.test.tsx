import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate, useLocation } from "react-router-dom";
import "@testing-library/jest-dom";
import SubmitEvidence from "../SubmitEvidence";
import userEvent from "@testing-library/user-event";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: jest.fn(),
  useLocation: jest.fn(),
}));

describe("SubmitEvidence", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useLocation as jest.Mock).mockReturnValue({
      state: { categoryId: "1", pointId: "1.1", companyId: "100" },
    });
  });

  test("renders category and evaluation point correctly", () => {
    render(
      <MemoryRouter>
        <SubmitEvidence />
      </MemoryRouter>
    );

    expect(screen.getByText(/Submit Evidence - 1/i)).toBeInTheDocument();
    expect(screen.getByText(/\(Evaluation Point 1.1\)/i)).toBeInTheDocument();
  });

  test("allows entering text evidence", () => {
    render(
      <MemoryRouter>
        <SubmitEvidence />
      </MemoryRouter>
    );

    const textArea = screen.getByRole("textbox");
    fireEvent.change(textArea, { target: { value: "This is my evidence." } });

    expect(textArea).toHaveValue("This is my evidence.");
  });

  test("allows file selection via file input", async () => {
    const file = new File(["test content"], "document.pdf", {
      type: "application/pdf",
    });

    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/submitEvidence",
            state: { categoryId: "1", pointId: "1.1", companyId: "123" },
          },
        ]}
      >
        <SubmitEvidence />
      </MemoryRouter>
    );

    const dropZoneText = screen.getByText(/Drag & drop a file here/i);
    const fileInput = dropZoneText.parentElement!.querySelector(
      "input[type='file']"
    ) as HTMLInputElement;

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText("document.pdf")).toBeInTheDocument();
    });
  });

  test("removes selected files", async () => {
    const file = new File(["test content"], "document.pdf", {
      type: "application/pdf",
    });

    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/submitEvidence",
            state: { categoryId: "1", pointId: "1.1", companyId: "123" },
          },
        ]}
      >
        <SubmitEvidence />
      </MemoryRouter>
    );

    const dropZoneText = screen.getByText(/Drag & drop a file here/i);
    const fileInput = dropZoneText.parentElement!.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText("document.pdf")).toBeInTheDocument();
    });

    const removeButtons = screen.getAllByTitle("Remove file");
    fireEvent.click(removeButtons[0]);

    await waitFor(() => {
      expect(screen.queryByText("document.pdf")).not.toBeInTheDocument();
    });
  });

  test("submits evidence and navigates back", async () => {
    // ✅ 1. Add missing reportId to location state
    (useLocation as jest.Mock).mockReturnValue({
      state: {
        categoryId: "1",
        pointId: "1.1",
        companyId: "100",
        reportId: "500", // Add required reportId
      },
    });

    // ✅ 2. Mock sessionStorage token
    const mockToken = "fake-token-123";
    Storage.prototype.getItem = jest.fn((key) => {
      if (key === "token") return mockToken;
      return null;
    });

    // ✅ 3. Mock API calls in sequence
    global.fetch = jest
      .fn()
      // First call - GET existing evidence (empty)
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve([]),
        })
      )
      // Second call - POST submission
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve("Evidence submitted"),
        })
      );

    render(
      <MemoryRouter>
        <SubmitEvidence />
      </MemoryRouter>
    );

    // ✅ 4. Wait for initial data load
    await waitFor(() => {
      expect(screen.getByRole("textbox")).toBeInTheDocument();
    });

    // ✅ 5. Use userEvent for realistic interactions
    await userEvent.type(screen.getByRole("textbox"), "Some evidence text");

    // ✅ 6. Submit the form
    await userEvent.click(screen.getByRole("button", { name: /Submit/i }));

    // ✅ 7. Verify API calls
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:8080/api/evidence/submit",
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            Authorization: `Bearer ${mockToken}`,
          }),
        })
      );
    });

    // ✅ 8. Verify navigation
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  test("shows alert and prevents submission when missing required IDs", () => {
    (useLocation as jest.Mock).mockReturnValue({ state: {} });

    window.alert = jest.fn();

    render(
      <MemoryRouter>
        <SubmitEvidence />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

    expect(window.alert).toHaveBeenCalledWith("❌ Missing required IDs.");
  });
});
