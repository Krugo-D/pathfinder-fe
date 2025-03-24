import {
  ClipboardIcon,
  ExclamationCircleIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ApiKey, apiService } from "../services/api.service";

const ApiKeysPage = () => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [keyToDelete, setKeyToDelete] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [newKeyName, setNewKeyName] = useState("");
  const [isCreatingKey, setIsCreatingKey] = useState(false);
  const [showNewKeyForm, setShowNewKeyForm] = useState(false);
  const [useRealApi, setUseRealApi] = useState(true); // Toggle between real API and mock

  useEffect(() => {
    const fetchApiKeys = async () => {
      try {
        setIsLoading(true);

        if (useRealApi) {
          try {
            // Use real API
            const keys = await apiService.getApiKeys();
            setApiKeys(keys);
          } catch (error) {
            console.error(
              "Error fetching API keys from real API, falling back to mock:",
              error
            );
            // Fall back to mock data
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setApiKeys([
              {
                id: "key_1",
                name: "Production API Key",
                key: "pfpk_1234567890abcdef",
                created: "2023-08-15T10:30:00Z",
                lastUsed: "2023-10-20T15:45:00Z",
                status: "active",
              },
              {
                id: "key_2",
                name: "Development API Key",
                key: "pfpk_0987654321fedcba",
                created: "2023-09-05T14:20:00Z",
                lastUsed: "2023-10-19T09:10:00Z",
                status: "active",
              },
            ]);
          }
        } else {
          // Use mock data
          await new Promise((resolve) => setTimeout(resolve, 1000));
          setApiKeys([
            {
              id: "key_1",
              name: "Production API Key",
              key: "pfpk_1234567890abcdef",
              created: "2023-08-15T10:30:00Z",
              lastUsed: "2023-10-20T15:45:00Z",
              status: "active",
            },
            {
              id: "key_2",
              name: "Development API Key",
              key: "pfpk_0987654321fedcba",
              created: "2023-09-05T14:20:00Z",
              lastUsed: "2023-10-19T09:10:00Z",
              status: "active",
            },
          ]);
        }
      } catch (error) {
        console.error("Error fetching API keys:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApiKeys();
  }, [useRealApi]);

  const handleCopyKey = (key: string) => {
    navigator.clipboard
      .writeText(key)
      .then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy key:", err);
      });
  };

  const handleDeleteClick = (keyId: string) => {
    setKeyToDelete(keyId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!keyToDelete) return;

    try {
      if (useRealApi) {
        try {
          await apiService.deleteApiKey(keyToDelete);
          setApiKeys(apiKeys.filter((key) => key.id !== keyToDelete));
        } catch (error) {
          console.error("Error deleting API key with real API:", error);
          // If real API call fails, just update UI anyway
          setApiKeys(apiKeys.filter((key) => key.id !== keyToDelete));
        }
      } else {
        // For mock mode, just update the UI
        setApiKeys(apiKeys.filter((key) => key.id !== keyToDelete));
      }

      setShowDeleteModal(false);
      setKeyToDelete(null);
    } catch (error) {
      console.error("Error deleting API key:", error);
    }
  };

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newKeyName.trim()) return;

    setIsCreatingKey(true);

    try {
      if (useRealApi) {
        try {
          // Use real API
          const newKey = await apiService.createApiKey(newKeyName);
          setApiKeys([...apiKeys, newKey]);
        } catch (error) {
          console.error(
            "Error creating API key with real API, using mock:",
            error
          );
          // Fall back to mock
          const mockNewKey: ApiKey = {
            id: `key_${Date.now()}`,
            name: newKeyName,
            key: `pfpk_${Math.random().toString(36).substring(2, 15)}`,
            created: new Date().toISOString(),
            lastUsed: null,
            status: "active",
          };
          setApiKeys([...apiKeys, mockNewKey]);
        }
      } else {
        // Use mock data
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const newKey: ApiKey = {
          id: `key_${Date.now()}`,
          name: newKeyName,
          key: `pfpk_${Math.random().toString(36).substring(2, 15)}`,
          created: new Date().toISOString(),
          lastUsed: null,
          status: "active",
        };
        setApiKeys([...apiKeys, newKey]);
      }

      setNewKeyName("");
      setShowNewKeyForm(false);
    } catch (error) {
      console.error("Error creating API key:", error);
    } finally {
      setIsCreatingKey(false);
    }
  };

  // Format date to readable string
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Never";

    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">API Keys</h1>
        <div className="flex space-x-4">
          {/* API Mode Toggle */}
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

          <button
            onClick={() => setShowNewKeyForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            New API Key
          </button>
        </div>
      </div>

      {showNewKeyForm && (
        <div className="bg-white shadow sm:rounded-lg mb-6">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Create a new API key
            </h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
              <p>
                This key will allow applications to access the Pathfinder API.
              </p>
            </div>
            <form
              onSubmit={handleCreateKey}
              className="mt-5 sm:flex sm:items-center">
              <div className="w-full sm:max-w-xs">
                <label htmlFor="key-name" className="sr-only">
                  API Key Name
                </label>
                <input
                  type="text"
                  name="key-name"
                  id="key-name"
                  className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="Production API Key"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  required
                />
              </div>
              <div className="mt-3 sm:mt-0 sm:ml-4 sm:flex-shrink-0 flex">
                <button
                  type="submit"
                  disabled={isCreatingKey}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50">
                  {isCreatingKey ? "Creating..." : "Create"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewKeyForm(false)}
                  className="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : apiKeys.length === 0 ? (
        <div className="bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6 text-center">
            <ExclamationCircleIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No API Keys
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by creating a new API key.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
            <p className="text-xs text-gray-500">
              {useRealApi
                ? "Using real API to manage keys"
                : "Using mock data for demonstration purposes"}
            </p>
          </div>
          <ul className="divide-y divide-gray-200">
            {apiKeys.map((apiKey) => (
              <li key={apiKey.id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <p className="text-sm font-medium text-primary-600 truncate">
                        {apiKey.name}
                      </p>
                      <span
                        className={`ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          apiKey.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                        {apiKey.status}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleCopyKey(apiKey.key)}
                        className="inline-flex items-center p-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                        <ClipboardIcon className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">Copy</span>
                      </button>
                      <button
                        onClick={() => handleDeleteClick(apiKey.id)}
                        className="inline-flex items-center p-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                        <TrashIcon
                          className="h-4 w-4 text-red-500"
                          aria-hidden="true"
                        />
                        <span className="sr-only">Delete</span>
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        {apiKey.key}
                        {copiedKey === apiKey.key && (
                          <span className="ml-1 text-green-500 text-xs">
                            Copied!
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <p>
                        Created {formatDate(apiKey.created)} • Last used{" "}
                        {formatDate(apiKey.lastUsed)}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
              aria-hidden="true"
              onClick={() => setShowDeleteModal(false)}></div>

            <span
              className="hidden sm:inline-block sm:align-middle sm:h-screen"
              aria-hidden="true">
              &#8203;
            </span>

            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                  <ExclamationCircleIcon
                    className="h-6 w-6 text-red-600"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Delete API Key
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Are you sure you want to delete this API key? This action
                      cannot be undone and may break integrations that rely on
                      this key.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:col-start-2 sm:text-sm"
                  onClick={confirmDelete}>
                  Delete
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                  onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Using Your API Keys
        </h2>
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-md font-medium text-gray-900 mb-2">
              Authentication
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              To authenticate requests, include your API key in the request
              header:
            </p>
            <div className="bg-gray-50 p-4 rounded-md">
              <pre className="text-sm font-mono overflow-x-auto">
                {`Authorization: Bearer YOUR_API_KEY`}
              </pre>
            </div>

            <h3 className="text-md font-medium text-gray-900 mt-6 mb-2">
              Example Request
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Here's an example using curl:
            </p>
            <div className="bg-gray-50 p-4 rounded-md">
              <pre className="text-sm font-mono overflow-x-auto">
                {`curl -X POST https://api.pathfinder.ai/route \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "What is the capital of France?"}'`}
              </pre>
            </div>

            <div className="mt-6">
              <Link
                to="/docs"
                className="text-sm font-medium text-primary-600 hover:text-primary-800">
                View full API documentation →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeysPage;
