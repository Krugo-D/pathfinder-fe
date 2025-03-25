import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import EmailLoginForm from "../components/auth/EmailLoginForm";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get redirect path from location state or default to dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem("auth_token");
    if (token) {
      navigate("/chat");
    }
  }, [navigate]);

  const handleLoginSuccess = (_token: string, _user: any) => {
    // Redirect to dashboard or original requested page
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Pathfinder
          </h2>
        </Link>
        <h2 className="mt-6 text-center text-2xl font-bold text-gray-900">
          Sign in to your account
        </h2>
      </div>

      {/* Email Login Form */}
      <EmailLoginForm onLoginSuccess={handleLoginSuccess} />
    </div>
  );
};

export default LoginPage;
