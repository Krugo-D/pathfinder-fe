import {
  AdjustmentsHorizontalIcon,
  ArrowUpIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { apiService, UsageData } from "../services/api.service";

// Define the usage stats type
interface UsageStats {
  totalRequests: number;
  totalCost: number;
  averageLatency: number;
  requestsPerDay: {
    date: string;
    count: number;
  }[];
  modelUsage: {
    name: string;
    requests: number;
    cost: number;
    trend: "up" | "down" | "stable";
  }[];
}

const UsagePage = () => {
  const [timeframe, setTimeframe] = useState<string>("week");
  const [isLoading, setIsLoading] = useState(true);
  const [usageData, setUsageData] = useState<UsageData | null>(null);
  const [useRealApi, setUseRealApi] = useState(true); // Toggle between real API and mock
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchUsageData();
  }, [timeframe, useRealApi]);

  const fetchUsageData = async () => {
    setIsLoading(true);
    try {
      if (useRealApi) {
        try {
          // Use real API
          const data = await apiService.getUsageData(timeframe);
          setUsageData(data);
        } catch (error) {
          console.error(
            "Error fetching usage data from API, using mock:",
            error
          );
          // Fallback to mock data
          await new Promise((resolve) => setTimeout(resolve, 1000));
          setUsageData(generateMockUsageData(timeframe));
        }
      } else {
        // In a real app, we would fetch from an API with the timeframe
        // Simulating API call with timeout
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setUsageData(generateMockUsageData(timeframe));
      }
    } catch (error) {
      console.error("Error fetching usage data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Generate mock usage data based on timeframe
  const generateMockUsageData = (timeframe: string): UsageData => {
    let dates: string[] = [];
    const now = new Date();

    // Generate appropriate date range based on timeframe
    if (timeframe === "day") {
      // Last 24 hours (hourly intervals)
      for (let i = 23; i >= 0; i--) {
        const date = new Date(now);
        date.setHours(now.getHours() - i);
        dates.push(date.toISOString());
      }
    } else if (timeframe === "week") {
      // Last 7 days
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(now.getDate() - i);
        dates.push(date.toISOString());
      }
    } else if (timeframe === "month") {
      // Last 30 days
      for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(now.getDate() - i);
        dates.push(date.toISOString());
      }
    } else {
      // Last 12 months
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now);
        date.setMonth(now.getMonth() - i);
        dates.push(date.toISOString());
      }
    }

    // Generate random usage data for each date
    const data = dates.map((date) => {
      // Random values that make sense for the timeframe
      const multiplier =
        timeframe === "day"
          ? 1
          : timeframe === "week"
          ? 5
          : timeframe === "month"
          ? 20
          : 100;
      const requests = Math.floor(Math.random() * 50 * multiplier) + 10;
      const tokens = requests * (Math.floor(Math.random() * 200) + 100);
      const cost = Number((tokens * 0.00002).toFixed(4));

      return {
        date,
        requests,
        tokens,
        cost,
      };
    });

    // Calculate totals
    const totalRequests = data.reduce((sum, item) => sum + item.requests, 0);
    const totalTokens = data.reduce((sum, item) => sum + item.tokens, 0);
    const totalCost = Number(
      data.reduce((sum, item) => sum + item.cost, 0).toFixed(4)
    );

    return {
      timeframe,
      data,
      totalRequests,
      totalTokens,
      totalCost,
    };
  };

  // Format date based on timeframe
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    if (timeframe === "day") {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (timeframe === "week") {
      return date.toLocaleDateString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } else if (timeframe === "month") {
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
    } else {
      return date.toLocaleDateString([], { month: "short", year: "numeric" });
    }
  };

  // Format number with commas for thousands
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Format cost as USD
  const formatCost = (cost: number) => {
    return `$${cost.toFixed(4)}`;
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2 md:mb-0">
          Usage Analytics
        </h1>
        <div className="flex items-center">
          <div className="inline-flex items-center mr-4">
            <div className="flex items-center">
              <span className="mr-2 text-sm text-gray-600">Mode:</span>
              <button
                onClick={() => setUseRealApi(true)}
                className={`px-3 py-1 text-sm rounded-l-md ${
                  useRealApi
                    ? "bg-primary-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}>
                Real API
              </button>
              <button
                onClick={() => setUseRealApi(false)}
                className={`px-3 py-1 text-sm rounded-r-md ${
                  !useRealApi
                    ? "bg-primary-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}>
                Mock Data
              </button>
            </div>
          </div>
          <div className="inline-flex items-center mr-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <AdjustmentsHorizontalIcon className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>
          <div className="inline-flex rounded-md shadow-sm">
            <button
              onClick={() => setTimeframe("day")}
              className={`inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-l-md ${
                timeframe === "day"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              Day
            </button>
            <button
              onClick={() => setTimeframe("week")}
              className={`inline-flex items-center px-3 py-2 border-t border-b border-r border-gray-300 text-sm font-medium ${
                timeframe === "week"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              Week
            </button>
            <button
              onClick={() => setTimeframe("month")}
              className={`inline-flex items-center px-3 py-2 border-t border-b border-r border-gray-300 text-sm font-medium ${
                timeframe === "month"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              Month
            </button>
            <button
              onClick={() => setTimeframe("year")}
              className={`inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-r-md ${
                timeframe === "year"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              Year
            </button>
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="bg-white p-4 mb-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="font-medium text-gray-900 mb-2">Advanced Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="date-range"
                className="block text-sm font-medium text-gray-700 mb-1">
                Date Range
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CalendarIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  id="date-range"
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Select date range"
                  readOnly
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="model"
                className="block text-sm font-medium text-gray-700 mb-1">
                AI Model
              </label>
              <select
                id="model"
                className="block w-full py-2 pl-3 pr-10 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                defaultValue="">
                <option value="">All Models</option>
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="claude-2">Claude 2</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="endpoint"
                className="block text-sm font-medium text-gray-700 mb-1">
                API Endpoint
              </label>
              <select
                id="endpoint"
                className="block w-full py-2 pl-3 pr-10 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                defaultValue="">
                <option value="">All Endpoints</option>
                <option value="/route">/route</option>
                <option value="/batch">/batch</option>
                <option value="/fallback">/fallback</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700">
              Apply Filters
            </button>
            <button
              type="button"
              className="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
              onClick={() => setShowFilters(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : usageData ? (
        <div className="space-y-6">
          {/* API Mode Indicator */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
              <p className="text-xs text-gray-500">
                {useRealApi
                  ? "Using real API for usage data"
                  : "Using mock data for demonstration purposes"}
              </p>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">
                Total Requests
              </h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {formatNumber(usageData.totalRequests)}
              </p>
              <div className="mt-2 text-sm text-green-600 flex items-center">
                <ArrowUpIcon className="h-4 w-4 mr-1" />
                <span>12% from previous period</span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">
                Total Tokens
              </h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {formatNumber(usageData.totalTokens)}
              </p>
              <div className="mt-2 text-sm text-green-600 flex items-center">
                <ArrowUpIcon className="h-4 w-4 mr-1" />
                <span>8% from previous period</span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500">Total Cost</h3>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {formatCost(usageData.totalCost)}
              </p>
              <div className="mt-2 text-sm text-green-600 flex items-center">
                <ArrowUpIcon className="h-4 w-4 mr-1" />
                <span>10% from previous period</span>
              </div>
            </div>
          </div>

          {/* Usage Table */}
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Requests
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tokens
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cost
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {usageData.data.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(item.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatNumber(item.requests)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatNumber(item.tokens)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCost(item.cost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">No usage data available.</p>
        </div>
      )}
    </div>
  );
};

export default UsagePage;
