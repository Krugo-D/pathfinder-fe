import { useState } from "react";
import { apiService } from "../../services/api.service";

interface EmailLoginFormProps {
  onLoginSuccess: (token: string, user: any) => void;
}

// For development testing - hardcoded OTP
const TEST_OTP = "123456";

const EmailLoginForm: React.FC<EmailLoginFormProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  // Add a hint message for development
  const [devHint, setDevHint] = useState("");

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setDevHint("");

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      await apiService.requestEmailOtp(email);
      setOtpSent(true);
      // Add development hint
      setDevHint(`For testing, you can use code: ${TEST_OTP}`);
    } catch (error) {
      setError("Failed to send verification code. Please try again.");
      console.error("Error requesting OTP:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!otp) {
      setError("Please enter the verification code");
      return;
    }

    setIsLoading(true);

    try {
      // For development, allow the test OTP to work
      if (otp === TEST_OTP) {
        // Create a simulated successful response
        const mockUser = {
          id: "dev-user-123",
          email: email,
          name: name || email.split("@")[0],
          llmKeys: [],
        };
        const mockToken = "dev-token-" + Date.now();

        localStorage.setItem("auth_token", mockToken);
        onLoginSuccess(mockToken, mockUser);
        return;
      }

      // Regular OTP verification flow
      const result = await apiService.verifyEmailOtp(email, otp, name);
      if (result.success) {
        localStorage.setItem("auth_token", result.token);
        onLoginSuccess(result.token, result.user);
      } else {
        setError(result.message || "Invalid verification code");
      }
    } catch (error) {
      setError("Failed to verify code. Please try again.");
      console.error("Error verifying OTP:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
        <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900">
          {otpSent ? "Enter Verification Code" : "Sign in with Email"}
        </h2>

        {error && (
          <div className="mt-4 bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {devHint && (
          <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-4">
            <p className="text-sm text-blue-700">{devHint}</p>
          </div>
        )}

        {!otpSent ? (
          <form className="mt-6 space-y-6" onSubmit={handleRequestOtp}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700">
                Name (optional)
              </label>
              <div className="mt-1">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Your name"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50">
                {isLoading ? "Sending..." : "Send Verification Code"}
              </button>
            </div>
          </form>
        ) : (
          <form className="mt-6 space-y-6" onSubmit={handleVerifyOtp}>
            <div>
              <p className="text-sm text-gray-600 mb-4">
                We've sent a verification code to <strong>{email}</strong>.
                Please enter it below.
              </p>
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-gray-700">
                Verification Code
              </label>
              <div className="mt-1">
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="123456"
                  autoFocus
                  maxLength={6}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="text-sm font-medium text-primary-600 hover:text-primary-500">
                Change email
              </button>
              <button
                type="button"
                onClick={handleRequestOtp}
                disabled={isLoading}
                className="text-sm font-medium text-primary-600 hover:text-primary-500">
                Resend code
              </button>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50">
                {isLoading ? "Verifying..." : "Verify and Sign In"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EmailLoginForm;
