import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiService } from "../../services/api.service";
import { fireEvent, render, screen, waitFor } from "../../tests/test-utils";
import ApiKeysPage from "../ApiKeysPage";

// Mock the API service
vi.mock("../../services/api.service", () => ({
  apiService: {
    getApiKeys: vi.fn(),
    createApiKey: vi.fn(),
    deleteApiKey: vi.fn(),
  },
}));

describe("ApiKeysPage", () => {
  const mockApiKeys = [
    {
      id: "key1",
      name: "Test Key 1",
      key: "sk-test1",
      created: "2023-01-01T00:00:00Z",
      lastUsed: "2023-01-02T00:00:00Z",
      status: "active",
    },
    {
      id: "key2",
      name: "Test Key 2",
      key: "sk-test2",
      created: "2023-01-03T00:00:00Z",
      lastUsed: null,
      status: "active",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    // Mock the API calls
    (apiService.getApiKeys as any).mockResolvedValue(mockApiKeys);
  });

  it("renders the API keys page with title", async () => {
    render(<ApiKeysPage />);

    expect(screen.getByText(/API Keys/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(apiService.getApiKeys).toHaveBeenCalled();
    });
  });

  it("displays API keys from the API", async () => {
    render(<ApiKeysPage />);

    await waitFor(() => {
      expect(screen.getByText("Test Key 1")).toBeInTheDocument();
      expect(screen.getByText("Test Key 2")).toBeInTheDocument();
    });
  });

  it("allows creating a new API key", async () => {
    // Mock the API response for creating a key
    const newKey = {
      id: "key3",
      name: "New Key",
      key: "sk-new",
      created: "2023-01-04T00:00:00Z",
      lastUsed: null,
      status: "active",
    };
    (apiService.createApiKey as any).mockResolvedValue(newKey);

    render(<ApiKeysPage />);

    // Find the create key button and click it
    const createButton = await screen.findByText(/Create New Key/i);
    fireEvent.click(createButton);

    // Find the input field and enter a name
    const input = screen.getByPlaceholderText(/Enter key name/i);
    fireEvent.change(input, { target: { value: "New Key" } });

    // Find the submit button and click it
    const submitButton = screen.getByText(/Create/i);
    fireEvent.click(submitButton);

    // Verify the API was called
    await waitFor(() => {
      expect(apiService.createApiKey).toHaveBeenCalledWith("New Key");
    });
  });

  it("allows deleting an API key", async () => {
    (apiService.deleteApiKey as any).mockResolvedValue({});

    render(<ApiKeysPage />);

    // Wait for keys to load
    await waitFor(() => {
      expect(screen.getByText("Test Key 1")).toBeInTheDocument();
    });

    // Find the delete button for the first key and click it
    const deleteButtons = await screen.findAllByText(/Delete/i);
    fireEvent.click(deleteButtons[0]);

    // Find and click the confirm button
    const confirmButton = await screen.findByText(/Yes, Delete/i);
    fireEvent.click(confirmButton);

    // Verify the API was called
    await waitFor(() => {
      expect(apiService.deleteApiKey).toHaveBeenCalledWith("key1");
    });
  });

  it("toggles between real API and mock mode", async () => {
    render(<ApiKeysPage />);

    // Find the toggle buttons
    const mockButton = await screen.findByText(/Mock Data/i);

    // Click the mock button
    fireEvent.click(mockButton);

    // Now click real API button
    const realApiButton = await screen.findByText(/Real API/i);
    fireEvent.click(realApiButton);

    // Verify API was called again
    await waitFor(() => {
      expect(apiService.getApiKeys).toHaveBeenCalledTimes(2);
    });
  });
});
