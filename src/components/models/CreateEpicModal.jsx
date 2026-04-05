// components/models/CreateEpicModal.jsx
import { useState } from "react";
import EpicService from "../../services/EpicService";
import { useAuth } from "../../context/AuthContext";

export default function CreateEpicModal({ isOpen, onClose, onCreate, workspaceId }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const{token}=useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("Epic name is required");
    setLoading(true);
    setError("");

    try {
      const newEpic = await EpicService.createEpic(workspaceId, { name, description },token);
      onCreate(newEpic);
      setName("");
      setDescription("");
      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to create epic");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white w-full max-w-md rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4">Create Epic</h3>

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Epic name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full border rounded px-3 py-2"
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="bg-purple-600 text-white px-4 py-2 rounded">
              {loading ? "Creating..." : "Create Epic"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}