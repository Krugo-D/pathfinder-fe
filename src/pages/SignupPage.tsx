import { Link, useNavigate } from "react-router-dom";
import EmailLoginForm from "../components/auth/EmailLoginForm";

const SignupPage = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = (token: string, user: any) => {
    // Redirect to dashboard after successful login
    navigate("/dashboard");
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
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Or{" "}
          <Link
            to="/login"
            className="font-medium text-primary-600 hover:text-primary-500">
            sign in to your existing account
          </Link>
        </p>
      </div>

      <EmailLoginForm onLoginSuccess={handleLoginSuccess} />
    </div>
  );
};

export default SignupPage;
