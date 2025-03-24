import axios from "axios";

// Define the base URL for API requests from environment variables
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Type definitions
export interface RouteRequest {
  prompt: string;
  userContext?: string;
  options?: {
    maxTokens?: number;
    temperature?: number;
    stream?: boolean;
    preferredProvider?: string;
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

export interface UserLLMKey {
  id: string;
  provider: "openai" | "anthropic" | "google";
  isConfigured: boolean;
  created: string;
  lastUsed: string | null;
}

export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  llmKeys: UserLLMKey[];
  preferredProvider?: string;
}

class ApiService {
  private user: User | null = null;

  private getAuthHeader() {
    const token = localStorage.getItem("auth_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  // User Authentication Methods
  async loginWithGoogle(): Promise<User> {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/google/url`);
      const { url } = response.data;

      // Open Google OAuth in a popup
      const width = 500;
      const height = 600;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      const popup = window.open(
        url,
        "googleAuth",
        `width=${width},height=${height},left=${left},top=${top}`
      );

      return new Promise((resolve, reject) => {
        window.addEventListener("message", async (event) => {
          if (event.origin !== window.location.origin) return;
          if (event.data.type === "auth_success") {
            popup?.close();
            const { token } = event.data;
            localStorage.setItem("auth_token", token);
            const user = await this.getCurrentUser();
            resolve(user);
          }
          if (event.data.type === "auth_error") {
            popup?.close();
            reject(new Error(event.data.error));
          }
        });
      });
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // Email OTP Authentication
  async requestEmailOtp(email: string): Promise<{ success: boolean }> {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/email/request-otp`,
        {
          email,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async verifyEmailOtp(
    email: string,
    otp: string,
    name?: string
  ): Promise<{
    success: boolean;
    token?: string;
    user?: User;
    message?: string;
  }> {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/email/verify`, {
        email,
        otp,
        name,
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async getCurrentUser(): Promise<User> {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/user`, {
        headers: this.getAuthHeader(),
      });
      this.user = response.data;
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    localStorage.removeItem("auth_token");
    this.user = null;
    window.location.href = "/login";
  }

  // LLM Key Management
  async addLLMKey(provider: string, key: string): Promise<UserLLMKey> {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/llm-keys`,
        { provider, key },
        { headers: this.getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async deleteLLMKey(keyId: string): Promise<void> {
    try {
      await axios.delete(`${API_BASE_URL}/user/llm-keys/${keyId}`, {
        headers: this.getAuthHeader(),
      });
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async updatePreferredProvider(provider: string): Promise<void> {
    try {
      await axios.put(
        `${API_BASE_URL}/user/preferred-provider`,
        { provider },
        { headers: this.getAuthHeader() }
      );
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async getUserProviders(): Promise<UserLLMKey[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/user/llm-keys`, {
        headers: this.getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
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

  // Handle common API errors
  private handleError(error: any) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        localStorage.removeItem("auth_token");
        window.location.href = "/login";
      }
      console.error("API Error:", error.response?.data || error.message);
    } else {
      console.error("Unexpected error:", error);
    }
  }
}

// Export a singleton instance
export const apiService = new ApiService();
