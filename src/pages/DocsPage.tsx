import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Link } from "react-router-dom";

const DocsPage = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        Documentation
      </h1>

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar navigation */}
        <div className="lg:w-64 lg:shrink-0 mb-8 lg:mb-0 lg:mr-10">
          <div className="sticky top-6">
            <nav className="space-y-1 bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Contents
              </h2>

              <button
                onClick={() => scrollToSection("introduction")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "introduction"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                Introduction
              </button>

              <button
                onClick={() => scrollToSection("getting-started")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "getting-started"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                Getting Started
              </button>

              <button
                onClick={() => scrollToSection("authentication")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "authentication"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                Authentication
              </button>

              <button
                onClick={() => scrollToSection("routing-api")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "routing-api"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                Routing API
              </button>

              <button
                onClick={() => scrollToSection("batch-processing")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "batch-processing"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                Batch Processing
              </button>

              <button
                onClick={() => scrollToSection("error-handling")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "error-handling"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                Error Handling
              </button>

              <button
                onClick={() => scrollToSection("sdks")}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md ${
                  activeSection === "sdks"
                    ? "bg-primary-100 text-primary-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                SDKs & Libraries
              </button>
            </nav>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 bg-white rounded-lg shadow-sm p-6 lg:p-8">
          <section id="introduction" className="mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              Introduction
            </h2>
            <p className="text-gray-600 mb-4">
              Pathfinder is an intelligent AI routing service that allows you to
              optimize your AI model usage by routing queries to the most
              appropriate model based on content, cost, performance, and other
              factors.
            </p>
            <p className="text-gray-600 mb-4">
              Instead of hardcoding specific AI model choices in your
              application, Pathfinder provides a unified API that intelligently
              selects the optimal model for each query. This enables you to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
              <li>Reduce costs by using cheaper models when appropriate</li>
              <li>Improve response quality by routing to specialized models</li>
              <li>
                Minimize latency by selecting faster models when speed is
                crucial
              </li>
              <li>Ensure high availability with automatic fallbacks</li>
              <li>Gain insights into your AI usage patterns</li>
            </ul>
            <p className="text-gray-600">
              This documentation will guide you through integrating Pathfinder
              into your application.
            </p>
          </section>

          <section id="getting-started" className="mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              Getting Started
            </h2>
            <p className="text-gray-600 mb-4">
              To start using Pathfinder, you'll need to:
            </p>
            <ol className="list-decimal pl-6 text-gray-600 mb-6 space-y-3">
              <li>
                <strong className="font-medium text-gray-800">
                  Create an account
                </strong>
                <p className="mt-1">
                  Sign up for a Pathfinder account if you haven't already. You
                  can register{" "}
                  <Link
                    to="/signup"
                    className="text-primary-600 hover:text-primary-800">
                    here
                  </Link>
                  .
                </p>
              </li>
              <li>
                <strong className="font-medium text-gray-800">
                  Generate an API key
                </strong>
                <p className="mt-1">
                  Once registered, generate an API key from the{" "}
                  <Link
                    to="/api-keys"
                    className="text-primary-600 hover:text-primary-800">
                    API Keys
                  </Link>{" "}
                  page.
                </p>
              </li>
              <li>
                <strong className="font-medium text-gray-800">
                  Make your first request
                </strong>
                <p className="mt-1">
                  Use your API key to make a request to the Pathfinder API
                  endpoints.
                </p>
              </li>
            </ol>

            <div className="bg-gray-50 p-4 rounded-md">
              <h3 className="text-sm font-medium text-gray-800 mb-2">
                Quick Start Example
              </h3>
              <pre className="text-sm font-mono overflow-x-auto">
                {`curl -X POST https://api.pathfinder.ai/route \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "What is the capital of France?",
    "options": {
      "max_tokens": 100
    }
  }'`}
              </pre>
            </div>
          </section>

          <section id="authentication" className="mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              Authentication
            </h2>
            <p className="text-gray-600 mb-4">
              Pathfinder uses API keys for authentication. Include your API key
              in the request header:
            </p>
            <div className="bg-gray-50 p-4 rounded-md mb-4">
              <pre className="text-sm font-mono overflow-x-auto">
                {`Authorization: Bearer YOUR_API_KEY`}
              </pre>
            </div>
            <p className="text-gray-600 mb-4">
              Keep your API key secure and don't expose it in client-side code.
              If you believe your API key has been compromised, you can
              regenerate it from the API Keys page.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Never share your API keys publicly or include them in
                    client-side code.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="routing-api" className="mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              Routing API
            </h2>
            <p className="text-gray-600 mb-4">
              The core of Pathfinder is the routing API, which intelligently
              selects the optimal AI model for your query.
            </p>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Endpoint
            </h3>
            <div className="bg-gray-50 p-4 rounded-md mb-4">
              <pre className="text-sm font-mono overflow-x-auto">
                {`POST https://api.pathfinder.ai/route`}
              </pre>
            </div>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Request Parameters
            </h3>
            <table className="min-w-full border-collapse mb-4">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Parameter
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Type
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Required
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    prompt
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    string
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Yes
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    The input text to be processed
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    options
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    object
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    No
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Additional options to control the response
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    options.max_tokens
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    integer
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    No
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Maximum number of tokens to generate
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    options.temperature
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    float
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    No
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Controls randomness (0-1)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    options.prefer
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    string
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    No
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Preference: 'speed', 'quality', or 'cost'
                  </td>
                </tr>
              </tbody>
            </table>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Example Request
            </h3>
            <div className="bg-gray-50 p-4 rounded-md mb-6">
              <pre className="text-sm font-mono overflow-x-auto">
                {`{
  "prompt": "Explain quantum computing in simple terms",
  "options": {
    "max_tokens": 150,
    "temperature": 0.7,
    "prefer": "quality"
  }
}`}
              </pre>
            </div>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Response Fields
            </h3>
            <table className="min-w-full border-collapse mb-4">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Field
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Type
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    response
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    string
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    The generated text response
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    model
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    string
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    The model used to generate the response
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    latency
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    integer
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Response time in milliseconds
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-800 border border-gray-200 font-mono">
                    tokens
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    object
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 border border-gray-200">
                    Token usage information
                  </td>
                </tr>
              </tbody>
            </table>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Example Response
            </h3>
            <div className="bg-gray-50 p-4 rounded-md">
              <pre className="text-sm font-mono overflow-x-auto">
                {`{
  "response": "Quantum computing is like having a super-powerful calculator that uses the strange rules of quantum physics. Normal computers use bits (0s and 1s), but quantum computers use 'qubits' that can be 0, 1, or both at the same time! This lets them solve certain complex problems much faster than regular computers.",
  "model": "gpt-4",
  "latency": 325,
  "tokens": {
    "prompt": 7,
    "completion": 53,
    "total": 60
  }
}`}
              </pre>
            </div>
          </section>

          <section id="batch-processing" className="mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              Batch Processing
            </h2>
            <p className="text-gray-600 mb-4">
              For processing multiple prompts efficiently, use the batch
              endpoint:
            </p>

            <div className="bg-gray-50 p-4 rounded-md mb-4">
              <pre className="text-sm font-mono overflow-x-auto">
                {`POST https://api.pathfinder.ai/batch`}
              </pre>
            </div>

            <p className="text-gray-600 mb-4">
              The batch API allows you to send multiple prompts in a single
              request. This is more efficient than making separate API calls for
              each prompt.
            </p>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Example Batch Request
            </h3>
            <div className="bg-gray-50 p-4 rounded-md">
              <pre className="text-sm font-mono overflow-x-auto">
                {`{
  "prompts": [
    {
      "id": "query1",
      "prompt": "What is the capital of France?",
      "options": { "prefer": "speed" }
    },
    {
      "id": "query2",
      "prompt": "Explain quantum entanglement",
      "options": { "prefer": "quality", "max_tokens": 200 }
    }
  ],
  "global_options": {
    "temperature": 0.5
  }
}`}
              </pre>
            </div>

            <p className="text-gray-600 mt-4">
              Consult the{" "}
              <Link
                to="/docs/api"
                className="text-primary-600 hover:text-primary-800">
                API Reference
              </Link>{" "}
              for full details on batch processing.
            </p>
          </section>

          <section id="error-handling" className="mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              Error Handling
            </h2>
            <p className="text-gray-600 mb-4">
              Pathfinder uses conventional HTTP response codes to indicate the
              success or failure of an API request:
            </p>

            <ul className="space-y-3 text-gray-600">
              <li>
                <strong className="text-gray-800">200 - OK</strong>: Request
                succeeded
              </li>
              <li>
                <strong className="text-gray-800">400 - Bad Request</strong>:
                Invalid request format
              </li>
              <li>
                <strong className="text-gray-800">401 - Unauthorized</strong>:
                Authentication failed
              </li>
              <li>
                <strong className="text-gray-800">403 - Forbidden</strong>:
                Valid credentials but insufficient permissions
              </li>
              <li>
                <strong className="text-gray-800">404 - Not Found</strong>: The
                requested resource doesn't exist
              </li>
              <li>
                <strong className="text-gray-800">
                  429 - Too Many Requests
                </strong>
                : Rate limit exceeded
              </li>
              <li>
                <strong className="text-gray-800">
                  500, 502, 503, 504 - Server Errors
                </strong>
                : Something went wrong on our end
              </li>
            </ul>

            <h3 className="text-lg font-medium text-gray-800 mt-6 mb-3">
              Error Response Format
            </h3>
            <div className="bg-gray-50 p-4 rounded-md mb-4">
              <pre className="text-sm font-mono overflow-x-auto">
                {`{
  "error": {
    "code": "rate_limit_exceeded",
    "message": "You have exceeded your rate limit. Please try again later.",
    "details": {
      "limit": 100,
      "reset_at": "2023-10-20T15:30:00Z"
    }
  }
}`}
              </pre>
            </div>

            <p className="text-gray-600">
              Always implement proper error handling in your applications to
              manage these responses gracefully.
            </p>
          </section>

          <section id="sdks" className="mb-4">
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              SDKs & Libraries
            </h2>
            <p className="text-gray-600 mb-6">
              We provide official client libraries for popular programming
              languages to make integration easier:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">
                  JavaScript/TypeScript
                </h3>
                <pre className="text-sm font-mono bg-gray-50 p-2 rounded mb-2">
                  npm install pathfinder-ai
                </pre>
                <a
                  href="#"
                  className="text-primary-600 hover:text-primary-800 text-sm flex items-center">
                  View on GitHub <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>

              <div className="border border-gray-200 rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">Python</h3>
                <pre className="text-sm font-mono bg-gray-50 p-2 rounded mb-2">
                  pip install pathfinder-ai
                </pre>
                <a
                  href="#"
                  className="text-primary-600 hover:text-primary-800 text-sm flex items-center">
                  View on GitHub <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>

              <div className="border border-gray-200 rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">Java</h3>
                <pre className="text-sm font-mono bg-gray-50 p-2 rounded mb-2">
                  {`<dependency>
  <groupId>ai.pathfinder</groupId>
  <artifactId>pathfinder-java</artifactId>
  <version>1.0.0</version>
</dependency>`}
                </pre>
                <a
                  href="#"
                  className="text-primary-600 hover:text-primary-800 text-sm flex items-center">
                  View on GitHub <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>

              <div className="border border-gray-200 rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">Go</h3>
                <pre className="text-sm font-mono bg-gray-50 p-2 rounded mb-2">
                  go get github.com/pathfinder-ai/pathfinder-go
                </pre>
                <a
                  href="#"
                  className="text-primary-600 hover:text-primary-800 text-sm flex items-center">
                  View on GitHub <ChevronRightIcon className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>

            <p className="text-gray-600 mt-6">
              Community-maintained libraries and integrations can be found in
              our{" "}
              <a href="#" className="text-primary-600 hover:text-primary-800">
                ecosystem directory
              </a>
              .
            </p>
          </section>

          <div className="mt-12 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Need more help? Contact{" "}
              <a
                href="mailto:support@pathfinder.ai"
                className="text-primary-600 hover:text-primary-800">
                support@pathfinder.ai
              </a>{" "}
              or join our{" "}
              <a href="#" className="text-primary-600 hover:text-primary-800">
                Discord community
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsPage;
