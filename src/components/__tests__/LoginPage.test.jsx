// @ts-nocheck
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, expect, test, vi } from "vitest";
import LoginPage from "../../pages/LoginPage";

// Mock API Service
vi.mock("../../services/api.service", () => ({
  apiService: {
    loginWithGoogle: vi.fn(),
  },
}));

// Mock components that might be used in LoginPage
vi.mock("../../components/auth/EmailLoginForm", () => ({
  default: () => <div data-testid="email-login-form">Mock Email Form</div>,
}));

// Tests for LoginPage component
describe("LoginPage Component", () => {
  test("renders login page with title", () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    // Check if the title appears on the page
    const titleElement = screen.getByText(/Sign in to your account/i);
    expect(titleElement).toBeInTheDocument();
  });
});
