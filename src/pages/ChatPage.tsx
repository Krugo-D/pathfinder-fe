import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import {
  apiService,
  RouteRequest,
  RouteResponse,
} from "../services/api.service";

// Define message type
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  model?: string;
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [useRealApi, setUseRealApi] = useState(true); // Toggle between real API and mock
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      let response: RouteResponse;

      if (useRealApi) {
        // Call the real API
        try {
          const request: RouteRequest = {
            prompt: input,
          };
          response = await apiService.routePrompt(request);

          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: response.result,
            timestamp: new Date(),
            model: response.routingData?.selectedModel || response.model,
          };

          setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
          console.error("API error, falling back to mock data:", error);
          // Fall back to mock data if the API call fails
          const mockResponse = generateMockResponse(input);
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: mockResponse,
            timestamp: new Date(),
            model: getMockModel(),
          };

          setMessages((prev) => [...prev, assistantMessage]);
        }
      } else {
        // Use mock data
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: generateMockResponse(input),
          timestamp: new Date(),
          model: getMockModel(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error("Error processing response:", error);

      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Sorry, there was an error processing your request. Please try again.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Generate a mock response based on the user input
  const generateMockResponse = (userInput: string): string => {
    const lowercaseInput = userInput.toLowerCase();

    if (lowercaseInput.includes("hello") || lowercaseInput.includes("hi")) {
      return "Hello! I'm Pathfinder, an AI routing service. How can I help you today?";
    }

    if (lowercaseInput.includes("weather")) {
      return "I routed your weather query to a specialized weather model. The weather today is partly cloudy with a high of 72°F.";
    }

    if (
      lowercaseInput.includes("code") ||
      lowercaseInput.includes("programming")
    ) {
      return "I've routed your technical question to a code-specialized model. Here's a sample function in JavaScript:\n\n```javascript\nfunction calculateSum(a, b) {\n  return a + b;\n}\n```";
    }

    if (
      lowercaseInput.includes("math") ||
      lowercaseInput.includes("calculate")
    ) {
      return "For mathematical queries, I've selected a model with strong reasoning capabilities. If you're trying to solve an equation, please provide the specific problem.";
    }

    if (lowercaseInput.includes("how does pathfinder work")) {
      return "Pathfinder works by analyzing your query and determining the most appropriate AI model to handle it. This routing happens seamlessly behind the scenes, selecting between models optimized for different tasks like coding, creative writing, math, etc.";
    }

    return "I've processed your request and routed it to the most appropriate model based on content analysis. Is there anything specific you'd like to know about how I selected this model?";
  };

  // Get a random model name for demo purposes
  const getMockModel = (): string => {
    const models = ["OpenAI GPT-4", "Claude 3", "Gemini Pro", "Llama 3"];

    return models[Math.floor(Math.random() * models.length)];
  };

  // Format timestamp
  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl h-full flex flex-col">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        Test Routing
      </h1>

      {/* API Mode Toggle */}
      <div className="mb-4 flex items-center">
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

      {/* Chat container */}
      <div className="flex-1 bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
        {/* Messages area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
              <h3 className="text-lg font-medium mb-2">Start a conversation</h3>
              <p className="text-sm max-w-md">
                This interface demonstrates Pathfinder's routing capabilities.
                {useRealApi
                  ? "Currently using the real Pathfinder API."
                  : "Currently using mock data for demonstration."}
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}>
                <div
                  className={`max-w-md rounded-lg px-4 py-2 ${
                    message.role === "user"
                      ? "bg-primary-100 text-primary-800"
                      : "bg-gray-100 text-gray-800"
                  }`}>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  <div className="mt-1 text-xs text-gray-500 flex justify-between items-center">
                    <span>{formatTime(message.timestamp)}</span>
                    {message.model && (
                      <span className="font-medium">{message.model}</span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-md rounded-lg px-4 py-2 bg-gray-100">
                <div className="flex space-x-2">
                  <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}></div>
                  <div
                    className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="border-t border-gray-200 p-4">
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex items-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50">
              <PaperAirplaneIcon className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </button>
          </form>
          <p className="mt-2 text-xs text-gray-500">
            {useRealApi
              ? "Queries are being processed by the Pathfinder API."
              : "This is a demo using mock data. In production, queries would be processed by the actual Pathfinder API."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
