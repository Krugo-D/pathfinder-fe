import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Header from "../navigation/Header";
import Sidebar from "../navigation/Sidebar";

const AuthLayout = () => {
  // In a real app, you'd check for authentication
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Simulate authentication check
    const checkAuth = async () => {
      // Replace with actual auth check
      const auth = localStorage.getItem("auth_token");
      setIsAuthenticated(!!auth);
    };

    checkAuth();
  }, []);

  // Show loading while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
