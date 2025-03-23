import {
  AdjustmentsHorizontalIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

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
  const [timeframe, setTimeframe] = useState<"7d" | "30d" | "90d">("30d");
  const [stats, setStats] = useState<UsageStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchUsageData = async () => {
      setIsLoading(true);

      try {
        // In a real app, we would fetch from an API with the timeframe
        // Simulating API call with timeout
        await new Promise((resolve) => setTimeout(resolve, 1200));

        // Mock data
        const mockStats: UsageStats = getMockData(timeframe);
        setStats(mockStats);
      } catch (error) {
        console.error("Error fetching usage data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsageData();
  }, [timeframe]);

  // Generate mock data based on timeframe
  const getMockData = (period: "7d" | "30d" | "90d"): UsageStats => {
    let days: number;
    let baseRequests: number;

    switch (period) {
      case "7d":
        days = 7;
        baseRequests = 2500;
        break;
      case "30d":
        days = 30;
        baseRequests = 12500;
        break;
      case "90d":
        days = 90;
        baseRequests = 32000;
        break;
    }

    // Generate daily data
    const dailyData = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - (days - i - 1));

      // Generate somewhat random but trending upward data
      const randomFactor = 0.7 + Math.random() * 0.6;
      const trend = 1 + (i / days) * 0.5; // Trend factor increases over time
      const count = Math.round((baseRequests / days) * randomFactor * trend);

      dailyData.push({
        date: date.toISOString().split("T")[0],
        count,
      });
    }

    // Calculate total from daily data
    const totalRequests = dailyData.reduce((sum, day) => sum + day.count, 0);

    return {
      totalRequests,
      totalCost: +(totalRequests * 0.002).toFixed(2),
      averageLatency: Math.round(350 + Math.random() * 150),
      requestsPerDay: dailyData,
      modelUsage: [
        {
          name: "OpenAI GPT-4",
          requests: Math.round(totalRequests * 0.45),
          cost: +(totalRequests * 0.45 * 0.003).toFixed(2),
          trend: "up",
        },
        {
          name: "Claude 3",
          requests: Math.round(totalRequests * 0.3),
          cost: +(totalRequests * 0.3 * 0.0025).toFixed(2),
          trend: "up",
        },
        {
          name: "Gemini Pro",
          requests: Math.round(totalRequests * 0.15),
          cost: +(totalRequests * 0.15 * 0.0015).toFixed(2),
          trend: "down",
        },
        {
          name: "Llama 3",
          requests: Math.round(totalRequests * 0.1),
          cost: +(totalRequests * 0.1 * 0.001).toFixed(2),
          trend: "stable",
        },
      ],
    };
  };

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2 md:mb-0">
          Usage Analytics
        </h1>
        <div className="flex items-center">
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
              onClick={() => setTimeframe("7d")}
              className={`inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-l-md ${
                timeframe === "7d"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              7 days
            </button>
            <button
              onClick={() => setTimeframe("30d")}
              className={`inline-flex items-center px-3 py-2 border-t border-b border-r border-gray-300 text-sm font-medium ${
                timeframe === "30d"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              30 days
            </button>
            <button
              onClick={() => setTimeframe("90d")}
              className={`inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-r-md ${
                timeframe === "90d"
                  ? "bg-primary-100 text-primary-700 border-primary-300"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}>
              90 days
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
                <option value="gpt-4">OpenAI GPT-4</option>
                <option value="claude-3">Claude 3</option>
                <option value="gemini-pro">Gemini Pro</option>
                <option value="llama-3">Llama 3</option>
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
      ) : stats ? (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Requests
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                {formatNumber(stats.totalRequests)}
              </p>
              <div className="mt-2 text-sm text-green-600 flex items-center">
                <ArrowUpIcon className="h-4 w-4 mr-1" />
                <span>12% from previous period</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Average Latency
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.averageLatency} ms
              </p>
              <div className="mt-2 text-sm text-red-600 flex items-center">
                <ArrowUpIcon className="h-4 w-4 mr-1" />
                <span>5% from previous period</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Cost
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                ${stats.totalCost.toFixed(2)}
              </p>
              <div className="mt-2 text-sm text-green-600 flex items-center">
                <ArrowDownIcon className="h-4 w-4 mr-1" />
                <span>3% from previous period</span>
              </div>
            </div>
          </div>

          {/* Requests chart */}
          <div className="bg-white rounded-lg shadow mb-8">
            <div className="px-6 py-5 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Requests Over Time
              </h3>
            </div>
            <div className="p-6">
              <div className="h-72 flex items-end space-x-2">
                {stats.requestsPerDay.map((day, index) => {
                  // Calculate height percentage based on max value
                  const maxValue = Math.max(
                    ...stats.requestsPerDay.map((d) => d.count)
                  );
                  const heightPercent = (day.count / maxValue) * 100;

                  return (
                    <div
                      key={index}
                      className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-primary-200 rounded-t hover:bg-primary-300 transition-colors relative group"
                        style={{ height: `${heightPercent}%` }}>
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
                          {day.count} requests
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1 w-full text-center overflow-hidden text-ellipsis whitespace-nowrap">
                        {day.date.split("-").slice(1).join("/")}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Model usage table */}
          <div className="bg-white rounded-lg shadow overflow-hidden mb-8">
            <div className="px-6 py-5 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Model Usage</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Model
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Requests
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      % of Total
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cost (USD)
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Trend
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {stats.modelUsage.map((model, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {model.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatNumber(model.requests)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {Math.round(
                          (model.requests / stats.totalRequests) * 100
                        )}
                        %
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${model.cost.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {model.trend === "up" ? (
                          <div className="flex items-center text-green-600">
                            <ArrowUpIcon className="h-4 w-4 mr-1" />
                            <span>Increasing</span>
                          </div>
                        ) : model.trend === "down" ? (
                          <div className="flex items-center text-red-600">
                            <ArrowDownIcon className="h-4 w-4 mr-1" />
                            <span>Decreasing</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-gray-600">
                            <span>Stable</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Download Reports
            </h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                Export as CSV
              </button>
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                Export as JSON
              </button>
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                Generate PDF Report
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-gray-500">
            No usage data available for the selected period.
          </p>
        </div>
      )}
    </div>
  );
};

export default UsagePage;
