import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginForm({ onSuccess, onOpen }) {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(email, password); // stores JWT + user info
      onSuccess(); // close modal
      navigate("/dashboard"); // redirect
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <h2 className="text-2xl font-bold mb-2">Login</h2>

      {error && <p className="text-red-500">{error}</p>}

      <input
        type="email"
        placeholder="Email"
        className="w-full border px-3 py-2 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border px-3 py-2 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {/* Forgot Password Link */}
      <div className="text-right text-sm -mt-2">
        <button
          type="button"
          onClick={() => onOpen("forgotPassword")}
          className="text-blue-500 hover:underline"
        >
          Forgot password?
        </button>
      </div>

      <button className="w-full bg-blue-500 text-white py-2 rounded">
        Login
      </button>
    </form>
  );
}
