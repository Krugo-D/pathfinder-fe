import axios from "axios";

// Define the base URL for API requests
// This should be configured from environment variables in a real app
const API_BASE_URL =
  import.meta.env.MODE === "production"
    ? "https://api.pathfinder.ai" // Production API URL
    : "http://localhost:3000"; // Development API URL

// Type definitions
export interface RouteRequest {
  prompt: string;
  userContext?: string;
  options?: {
    maxTokens?: number;
    temperature?: number;
    stream?: boolean;
  };
}

export interface RouteResponse {
  result: string;
  model: string;
  tokens: {
    prompt: number;
    completion: number;
    total: number;
  };
  cost: number;
  routingData?: {
    selectedModel: string;
    confidence: number;
    reasoning: string;
  };
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  created: string;
  lastUsed: string | null;
  status: "active" | "revoked";
}

export interface UsageData {
  timeframe: string;
  data: {
    date: string;
    requests: number;
    tokens: number;
    cost: number;
  }[];
  totalRequests: number;
  totalTokens: number;
  totalCost: number;
}

class ApiService {
  private getAuthHeader() {
    const token = localStorage.getItem("auth_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  // Route a prompt to the appropriate model
  async routePrompt(request: RouteRequest): Promise<RouteResponse> {
    try {
      const response = await axios.post(`${API_BASE_URL}/route`, request, {
        headers: this.getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Get all API keys for the current user
  async getApiKeys(): Promise<ApiKey[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/api-keys`, {
        headers: this.getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Create a new API key
  async createApiKey(name: string): Promise<ApiKey> {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api-keys`,
        { name },
        { headers: this.getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Delete an API key
  async deleteApiKey(keyId: string): Promise<void> {
    try {
      await axios.delete(`${API_BASE_URL}/api-keys/${keyId}`, {
        headers: this.getAuthHeader(),
      });
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Get usage data for the current user
  async getUsageData(timeframe: string = "week"): Promise<UsageData> {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/usage?timeframe=${timeframe}`,
        { headers: this.getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Handle common API errors
  private handleError(error: any) {
    if (axios.isAxiosError(error)) {
      // Handle unauthorized errors (401)
      if (error.response?.status === 401) {
        localStorage.removeItem("auth_token");
        // Redirect to login page in a real app
        window.location.href = "/login";
      }

      // Log all API errors
      console.error("API Error:", error.response?.data || error.message);
    } else {
      console.error("Unexpected error:", error);
    }
  }
}

// Export a singleton instance
export const apiService = new ApiService();
