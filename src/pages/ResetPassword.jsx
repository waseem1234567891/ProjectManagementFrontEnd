import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import UserService from "../services/UserService";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(true);
  const [validToken, setValidToken] = useState(false);

  // Validate token on mount
  useEffect(() => {
    const validateToken = async () => {
      try {
        await UserService.validateResetToken(token);
        setValidToken(true);
      } catch (e) {
        console.error("Invalid or expired token:", e);
        alert("Token is invalid or expired.");
        setValidToken(false);
      } finally {
        setLoading(false);
      }
    };

    if (token) validateToken();
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await UserService.resetPassword(token, formData.newPassword);
      alert("Password has been reset successfully!");
      navigate("/"); // redirect to login
    } catch (e) {
      console.error("Failed to reset password:", e);
      alert("Failed to reset password. Try again.");
    }
  };

  if (loading) return <p>Validating token...</p>;
  if (!validToken) return <p>Invalid or expired token.</p>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded-xl">
      <h1 className="text-2xl font-semibold mb-6">Reset Password</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-600">New Password</label>
          <input
            type="password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleChange}
            className="w-full p-2 mt-1 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-gray-600">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full p-2 mt-1 border rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white rounded"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
}
