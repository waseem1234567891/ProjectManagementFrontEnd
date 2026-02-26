import { useState } from "react";
import UserService from "../../services/UserService";

export default function ForgotPasswordForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await UserService.sendPasswordResetEmail(email);
      alert("Password reset email sent! Check your inbox.");
      onSuccess(); // close modal
    } catch (error) {
      console.error("Failed to send reset email:", error);
      alert(
        error?.message || "Failed to send reset email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-semibold">Forgot Password</h2>

      <div>
        <label className="block text-gray-600">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 mt-1 border rounded"
          placeholder="Enter your email"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded"
      >
        {loading ? "Sending..." : "Send Reset Email"}
      </button>
    </form>
  );
}
