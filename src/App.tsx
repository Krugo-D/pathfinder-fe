import { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";

// Layout components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

// Pages
import ApiKeysPage from "./pages/ApiKeysPage";
import ChatPage from "./pages/ChatPage";
import DashboardPage from "./pages/DashboardPage";
import DocsPage from "./pages/DocsPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import UsagePage from "./pages/UsagePage";

// Authentication guard
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  // Check if user is authenticated
  const isAuthenticated = localStorage.getItem("auth_token") !== null;

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render the protected component
  return <>{children}</>;
};

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in on mount
    const token = localStorage.getItem("auth_token");
    setIsLoggedIn(token !== null);

    // Listen for storage events (for when another tab logs in/out)
    const handleStorageChange = () => {
      const token = localStorage.getItem("auth_token");
      setIsLoggedIn(token !== null);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected routes with layout */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <div className="flex h-screen bg-gray-100">
                <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header
                    toggleSidebar={toggleSidebar}
                    isLoggedIn={isLoggedIn}
                  />
                  <main className="flex-1 overflow-y-auto">
                    <DashboardPage />
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />

        <Route
          path="/api-keys"
          element={
            <PrivateRoute>
              <div className="flex h-screen bg-gray-100">
                <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header
                    toggleSidebar={toggleSidebar}
                    isLoggedIn={isLoggedIn}
                  />
                  <main className="flex-1 overflow-y-auto">
                    <ApiKeysPage />
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <PrivateRoute>
              <div className="flex h-screen bg-gray-100">
                <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header
                    toggleSidebar={toggleSidebar}
                    isLoggedIn={isLoggedIn}
                  />
                  <main className="flex-1 overflow-y-auto">
                    <ChatPage />
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />

        <Route
          path="/usage"
          element={
            <PrivateRoute>
              <div className="flex h-screen bg-gray-100">
                <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header
                    toggleSidebar={toggleSidebar}
                    isLoggedIn={isLoggedIn}
                  />
                  <main className="flex-1 overflow-y-auto">
                    <UsagePage />
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />

        <Route
          path="/docs"
          element={
            <PrivateRoute>
              <div className="flex h-screen bg-gray-100">
                <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header
                    toggleSidebar={toggleSidebar}
                    isLoggedIn={isLoggedIn}
                  />
                  <main className="flex-1 overflow-y-auto">
                    <DocsPage />
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />

        {/* Fallback for any other route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
