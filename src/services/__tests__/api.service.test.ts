import axios from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiKey, apiService, RouteResponse, UsageData } from "../api.service";

// Mock axios
vi.mock("axios");
const mockedAxios = axios as unknown as {
  get: vi.Mock;
  post: vi.Mock;
  delete: vi.Mock;
};

describe("API Service", () => {
  beforeEach(() => {
    // Clear mocks before each test
    vi.clearAllMocks();
    // Mock localStorage
    const localStorageMock = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    };
    Object.defineProperty(window, "localStorage", { value: localStorageMock });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("routePrompt", () => {
    it("should route a prompt successfully", async () => {
      // Mock the response data
      const mockResponse: RouteResponse = {
        result: "Test response",
        model: "gpt-4",
        tokens: {
          prompt: 10,
          completion: 20,
          total: 30,
        },
        cost: 0.0006,
      };

      // Setup the axios mock to return our data
      mockedAxios.post.mockResolvedValueOnce({ data: mockResponse });

      // Call the service method
      const result = await apiService.routePrompt({
        prompt: "Test prompt",
        options: { maxTokens: 100 },
      });

      // Assertions
      expect(result).toEqual(mockResponse);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        expect.stringContaining("/route"),
        expect.objectContaining({ prompt: "Test prompt" }),
        expect.any(Object)
      );
    });

    it("should handle errors when routing a prompt", async () => {
      // Setup the axios mock to reject
      const errorMessage = "Network Error";
      mockedAxios.post.mockRejectedValueOnce(new Error(errorMessage));

      // Assertions
      await expect(
        apiService.routePrompt({ prompt: "Test prompt" })
      ).rejects.toThrow();
    });
  });

  describe("getApiKeys", () => {
    it("should retrieve API keys successfully", async () => {
      // Mock the response data
      const mockApiKeys: ApiKey[] = [
        {
          id: "1",
          name: "Test Key",
          key: "sk-123456",
          created: "2023-01-01T00:00:00Z",
          lastUsed: null,
          status: "active",
        },
      ];

      // Setup the axios mock
      mockedAxios.get.mockResolvedValueOnce({ data: mockApiKeys });

      // Call the service method
      const result = await apiService.getApiKeys();

      // Assertions
      expect(result).toEqual(mockApiKeys);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        expect.stringContaining("/api-keys"),
        expect.any(Object)
      );
    });
  });

  describe("createApiKey", () => {
    it("should create a new API key", async () => {
      // Mock the response data
      const mockApiKey: ApiKey = {
        id: "1",
        name: "New Key",
        key: "sk-123456",
        created: "2023-01-01T00:00:00Z",
        lastUsed: null,
        status: "active",
      };

      // Setup the axios mock
      mockedAxios.post.mockResolvedValueOnce({ data: mockApiKey });

      // Call the service method
      const result = await apiService.createApiKey("New Key");

      // Assertions
      expect(result).toEqual(mockApiKey);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        expect.stringContaining("/api-keys"),
        expect.objectContaining({ name: "New Key" }),
        expect.any(Object)
      );
    });
  });

  describe("deleteApiKey", () => {
    it("should delete an API key", async () => {
      // Setup the axios mock
      mockedAxios.delete.mockResolvedValueOnce({});

      // Call the service method
      await apiService.deleteApiKey("key-123");

      // Assertions
      expect(mockedAxios.delete).toHaveBeenCalledWith(
        expect.stringContaining("/api-keys/key-123"),
        expect.any(Object)
      );
    });
  });

  describe("getUsageData", () => {
    it("should retrieve usage data successfully", async () => {
      // Mock the response data
      const mockUsageData: UsageData = {
        timeframe: "week",
        data: [
          {
            date: "2023-01-01T00:00:00Z",
            requests: 100,
            tokens: 1000,
            cost: 0.02,
          },
        ],
        totalRequests: 100,
        totalTokens: 1000,
        totalCost: 0.02,
      };

      // Setup the axios mock
      mockedAxios.get.mockResolvedValueOnce({ data: mockUsageData });

      // Call the service method
      const result = await apiService.getUsageData("week");

      // Assertions
      expect(result).toEqual(mockUsageData);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        expect.stringContaining("/usage?timeframe=week"),
        expect.any(Object)
      );
    });
  });
});
