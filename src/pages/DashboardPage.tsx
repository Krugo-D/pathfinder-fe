import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  KeyIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Define the model type
interface Model {
  id: number;
  name: string;
  requests: number;
  cost: number;
  trend: "up" | "down";
}

// Define the stats type
interface DashboardStats {
  totalRequests: number;
  apiKeys: number;
  averageLatency: number;
  models: Model[];
}

const DashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalRequests: 0,
    apiKeys: 0,
    averageLatency: 0,
    models: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // In a real app, we would fetch from an API
        // Simulating API call with timeout
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Mock data
        setStats({
          totalRequests: 12543,
          apiKeys: 2,
          averageLatency: 423,
          models: [
            {
              id: 1,
              name: "OpenAI GPT-4",
              requests: 8765,
              cost: 234.56,
              trend: "up",
            },
            {
              id: 2,
              name: "Claude 3",
              requests: 3456,
              cost: 145.23,
              trend: "up",
            },
            {
              id: 3,
              name: "Gemini Pro",
              requests: 1276,
              cost: 45.67,
              trend: "down",
            },
            { id: 4, name: "Llama 3", requests: 987, cost: 12.45, trend: "up" },
          ],
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Dashboard</h1>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Requests
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatNumber(stats.totalRequests)}
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Link
                  to="/usage"
                  className="text-sm text-primary-600 hover:text-primary-800">
                  View details →
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                  <KeyIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">API Keys</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.apiKeys}
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Link
                  to="/api-keys"
                  className="text-sm text-primary-600 hover:text-primary-800">
                  Manage keys →
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                  <ClockIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Avg. Latency
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.averageLatency} ms
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Link
                  to="/usage"
                  className="text-sm text-primary-600 hover:text-primary-800">
                  Performance details →
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-yellow-100 text-yellow-600 mr-4">
                  <ChatBubbleLeftRightIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Test Routing
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    Try it out
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Link
                  to="/chat"
                  className="text-sm text-primary-600 hover:text-primary-800">
                  Go to chat →
                </Link>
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
                  {stats.models.map((model) => (
                    <tr key={model.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {model.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatNumber(model.requests)}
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
                        ) : (
                          <div className="flex items-center text-red-600">
                            <ArrowDownIcon className="h-4 w-4 mr-1" />
                            <span>Decreasing</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <Link
                to="/usage"
                className="text-sm font-medium text-primary-600 hover:text-primary-800">
                View all model usage →
              </Link>
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/api-keys/new"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="p-2 rounded-full bg-green-100 text-green-600 mr-3">
                  <KeyIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Generate New API Key
                  </p>
                  <p className="text-xs text-gray-500">
                    Create a new key for your application
                  </p>
                </div>
              </Link>

              <Link
                to="/chat"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="p-2 rounded-full bg-blue-100 text-blue-600 mr-3">
                  <ChatBubbleLeftRightIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Test Routing
                  </p>
                  <p className="text-xs text-gray-500">
                    Try out the routing with the chat UI
                  </p>
                </div>
              </Link>

              <Link
                to="/docs"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="p-2 rounded-full bg-purple-100 text-purple-600 mr-3">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    View Documentation
                  </p>
                  <p className="text-xs text-gray-500">
                    Learn how to integrate with our API
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
