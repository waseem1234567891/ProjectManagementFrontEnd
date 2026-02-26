import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function ChangePasswordForm({ onSuccess }) {
  const { changePassword } = useAuth(); // Make sure you have this function in your AuthContext
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    try {
      await changePassword(oldPassword, newPassword);
      setSuccessMsg("Password changed successfully!");
      onSuccess(); // Optionally close the modal
    } catch (err) {
      setError(err.message || "Failed to change password");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <h2 className="text-2xl font-bold mb-2">Change Password</h2>

      {error && <p className="text-red-500">{error}</p>}
      {successMsg && <p className="text-green-500">{successMsg}</p>}

      <input
        type="password"
        placeholder="Current Password"
        className="w-full border px-3 py-2 rounded"
        onChange={(e) => setOldPassword(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="New Password"
        className="w-full border px-3 py-2 rounded"
        onChange={(e) => setNewPassword(e.target.value)}
        required
      />

      <button className="w-full bg-green-500 text-white py-2 rounded">
        Change Password
      </button>
    </form>
  );
}
