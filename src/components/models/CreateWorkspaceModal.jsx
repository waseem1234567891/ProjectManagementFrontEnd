import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import WorkspaceService from "../../services/WorkspaceService";
import { useNavigate } from "react-router-dom";
import { useRefreshContext } from '../../context/RefreshContext';


const WORKSPACE_TYPES = [
  {
    key: "TEAM_MANAGED",
    title: "Team-managed",
    description: "Best for small teams that want autonomy and flexibility",
  },
  {
    key: "COMPANY_MANAGED",
    title: "Company-managed",
    description: "Standardized workspace with admin control",
  },
  {
    key: "KANBAN",
    title: "Kanban",
    description: "Visualize work and limit work in progress",
  },
];

export default function CreateWorkspaceModal({ onClose }) {
  const { token } = useAuth();
  const navigate = useNavigate();
const { triggerWorkspaceRefresh } = useRefreshContext();
  const [name, setName] = useState("");
  const [workspaceKey, setWorkspaceKey] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("TEAM_MANAGED");
  const [loading, setLoading] = useState(false);

  const handleNameChange = (value) => {
    setName(value);

    // Auto-generate workspace key from name (first 3 letters)
    if (!workspaceKey) {
      const key = value.replace(/[^a-zA-Z]/g, "").substring(0, 3).toUpperCase();
      setWorkspaceKey(key);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Workspace name is required");
      return;
    }

    if (!workspaceKey.trim()) {
      alert("Workspace key is required");
      return;
    }

    setLoading(true);

    try {
      const newWorkspace = await WorkspaceService.createWorkspace(
        {
          name,
          description,
          type,
          workspaceKey,
        },
        token
      );
      triggerWorkspaceRefresh(); // ✅ refresh only workspaces
      onClose();
      
    } catch (err) {
      console.error(err);
      alert(err?.message || "Failed to create workspace");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-xl p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Create workspace</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Workspace Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Workspace name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Product Development"
              className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Workspace Key */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Workspace key
            </label>
            <input
              type="text"
              value={workspaceKey}
              onChange={(e) =>
                setWorkspaceKey(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))
              }
              placeholder="e.g. DEV"
              className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Used for issue IDs (e.g. DEV-1, DEV-2)
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Workspace Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Workspace type
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {WORKSPACE_TYPES.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setType(item.key)}
                  className={`text-left border rounded-lg p-4 transition
                    ${
                      type === item.key
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-300 hover:border-blue-400"
                    }`}
                >
                  <h3 className="font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create workspace"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}