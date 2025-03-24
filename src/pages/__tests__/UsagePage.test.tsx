import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiService } from "../../services/api.service";
import { fireEvent, render, screen, waitFor } from "../../tests/test-utils";
import UsagePage from "../UsagePage";

// Mock the API service
vi.mock("../../services/api.service", () => ({
  apiService: {
    getUsageData: vi.fn(),
  },
}));

describe("UsagePage", () => {
  const mockUsageData = {
    timeframe: "week",
    data: [
      {
        date: "2023-01-01T00:00:00Z",
        requests: 100,
        tokens: 1000,
        cost: 0.02,
      },
      {
        date: "2023-01-02T00:00:00Z",
        requests: 150,
        tokens: 1500,
        cost: 0.03,
      },
    ],
    totalRequests: 250,
    totalTokens: 2500,
    totalCost: 0.05,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    // Mock the API calls
    (apiService.getUsageData as any).mockResolvedValue(mockUsageData);
  });

  it("renders the usage page with title", async () => {
    render(<UsagePage />);

    expect(screen.getByText(/Usage Analytics/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalled();
    });
  });

  it("displays usage data summary cards", async () => {
    render(<UsagePage />);

    await waitFor(() => {
      expect(screen.getByText("Total Requests")).toBeInTheDocument();
      expect(screen.getByText("Total Tokens")).toBeInTheDocument();
      expect(screen.getByText("Total Cost")).toBeInTheDocument();

      // Check if the values are displayed
      expect(screen.getByText("250")).toBeInTheDocument();
      expect(screen.getByText("2,500")).toBeInTheDocument();
      expect(screen.getByText("$0.0500")).toBeInTheDocument();
    });
  });

  it("displays usage data in a table", async () => {
    render(<UsagePage />);

    await waitFor(() => {
      // Check table headers
      expect(screen.getByText("Date")).toBeInTheDocument();
      expect(screen.getByText("Requests")).toBeInTheDocument();
      expect(screen.getByText("Tokens")).toBeInTheDocument();
      expect(screen.getByText("Cost")).toBeInTheDocument();

      // Check table data
      expect(screen.getByText("100")).toBeInTheDocument();
      expect(screen.getByText("150")).toBeInTheDocument();
      expect(screen.getByText("1,000")).toBeInTheDocument();
      expect(screen.getByText("1,500")).toBeInTheDocument();
      expect(screen.getByText("$0.0200")).toBeInTheDocument();
      expect(screen.getByText("$0.0300")).toBeInTheDocument();
    });
  });

  it("changes timeframe when timeframe buttons are clicked", async () => {
    render(<UsagePage />);

    // Wait for initial data to load
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalledWith("week");
    });

    // Click the month button
    const monthButton = screen.getByText("Month");
    fireEvent.click(monthButton);

    // Verify that API was called with month timeframe
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalledWith("month");
    });

    // Click the day button
    const dayButton = screen.getByText("Day");
    fireEvent.click(dayButton);

    // Verify that API was called with day timeframe
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalledWith("day");
    });

    // Click the year button
    const yearButton = screen.getByText("Year");
    fireEvent.click(yearButton);

    // Verify that API was called with year timeframe
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalledWith("year");
    });
  });

  it("toggles between real API and mock data", async () => {
    render(<UsagePage />);

    // Wait for initial data to load
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalled();
    });

    // Find the mock data button and click it
    const mockButton = screen.getByText("Mock Data");
    fireEvent.click(mockButton);

    // API should not be called again when switched to mock data
    expect(apiService.getUsageData).toHaveBeenCalledTimes(1);

    // Find the real API button and click it
    const realApiButton = screen.getByText("Real API");
    fireEvent.click(realApiButton);

    // API should be called again when switched back to real API
    await waitFor(() => {
      expect(apiService.getUsageData).toHaveBeenCalledTimes(2);
    });
  });

  it("shows filters when filters button is clicked", async () => {
    render(<UsagePage />);

    // Find the filters button and click it
    const filtersButton = screen.getByText("Filters");
    fireEvent.click(filtersButton);

    // Check if filters are displayed
    expect(screen.getByText("Advanced Filters")).toBeInTheDocument();
    expect(screen.getByText("Date Range")).toBeInTheDocument();
    expect(screen.getByText("AI Model")).toBeInTheDocument();

    // Click filters button again to hide
    fireEvent.click(filtersButton);

    // Filters should be hidden
    expect(screen.queryByText("Advanced Filters")).not.toBeInTheDocument();
  });
});
