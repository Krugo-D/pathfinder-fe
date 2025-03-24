import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "../../tests/test-utils";
import Header from "../Header";

// Mock useNavigate
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...(actual as any),
    useNavigate: () => vi.fn(),
  };
});

describe("Header", () => {
  const defaultProps = {
    toggleSidebar: vi.fn(),
    isLoggedIn: true,
  };

  it("renders the logo and navigation links", () => {
    render(<Header {...defaultProps} />);

    // Check for logo
    expect(screen.getByText(/Pathfinder/i)).toBeInTheDocument();

    // Check for navigation links
    expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Chat/i)).toBeInTheDocument();
    expect(screen.getByText(/API Keys/i)).toBeInTheDocument();
    expect(screen.getByText(/Usage/i)).toBeInTheDocument();
    expect(screen.getByText(/Docs/i)).toBeInTheDocument();
  });

  it("toggles mobile menu when hamburger button is clicked", () => {
    render(<Header {...defaultProps} />);

    // Mobile menu should be hidden initially
    expect(screen.queryByRole("menu")).not.toBeVisible();

    // Find and click the hamburger button
    const hamburgerButton = screen.getByLabelText(/toggle menu/i);
    fireEvent.click(hamburgerButton);

    // Mobile menu should be visible after clicking
    expect(screen.getByRole("menu")).toBeVisible();

    // Click again to hide
    fireEvent.click(hamburgerButton);

    // Mobile menu should be hidden again
    expect(screen.queryByRole("menu")).not.toBeVisible();
  });

  it("shows profile menu when profile button is clicked", () => {
    render(<Header {...defaultProps} />);

    // Profile menu should be hidden initially
    expect(screen.queryByText(/Sign out/i)).not.toBeInTheDocument();

    // Find and click the profile button
    const profileButton = screen.getByRole("button", { name: /user menu/i });
    fireEvent.click(profileButton);

    // Profile menu should be visible with sign out option
    expect(screen.getByText(/Sign out/i)).toBeInTheDocument();

    // Click outside to close the menu
    fireEvent.mouseDown(document.body);

    // Profile menu should be hidden again
    expect(screen.queryByText(/Sign out/i)).not.toBeInTheDocument();
  });
});
