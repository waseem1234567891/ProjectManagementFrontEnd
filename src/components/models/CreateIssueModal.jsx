import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import IssueService from "../../services/IssueService";
import EpicService from "../../services/EpicService";

export default function CreateIssueModal({
  isOpen,
  onClose,
  onCreate,
  workspaceId,
}) {
  const { token } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [epics, setEpics] = useState([]);

  const [issue, setIssue] = useState({
    title: "",
    description: "",
    type: "TASK",
    priority: "MEDIUM",
    dueDate: "",
    storyPoints: "",
    epicId: "", // ✅ NEW
  });

  useEffect(() => {
    if (isOpen) {
      loadEpics();
    }
  }, [isOpen]);

  const loadEpics = async () => {
    try {
      const data = await EpicService.getEpics(workspaceId);
      setEpics(data);
    } catch (err) {
      console.error("Failed to load epics:", err);
    }
  };

  if (!isOpen) return null;

  const handleChange = (e) => {
    setIssue({ ...issue, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setIssue({
      title: "",
      description: "",
      type: "TASK",
      priority: "MEDIUM",
      dueDate: "",
      storyPoints: "",
      epicId: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...issue,
        storyPoints: issue.storyPoints
          ? parseInt(issue.storyPoints)
          : null,
        dueDate: issue.dueDate || null,
        epicId: issue.epicId || null, // ✅ send epic
      };

      const createdIssue = await IssueService.createIssue(
        workspaceId,
        payload,
        token
      );

      onCreate(createdIssue);
      resetForm();
      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to create issue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">
          Create Issue
        </h3>

        {error && (
          <div className="mb-3 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <input
            type="text"
            name="title"
            placeholder="Issue title"
            value={issue.title}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-3 py-2"
          />

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description"
            value={issue.description}
            onChange={handleChange}
            rows="3"
            className="w-full border rounded-lg px-3 py-2"
          />

          {/* Type */}
          <select
            name="type"
            value={issue.type}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="TASK">TASK</option>
            <option value="BUG">BUG</option>
            <option value="STORY">STORY</option>
          </select>

          {/* Priority */}
          <select
            name="priority"
            value={issue.priority}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>

          {/* ✅ NEW: Epic Selector */}
          <select
            name="epicId"
            value={issue.epicId}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">No Epic</option>
            {epics.map(epic => (
              <option key={epic.id} value={epic.id}>
                {epic.name}
              </option>
            ))}
          </select>

          {/* Due Date */}
          <input
            type="date"
            name="dueDate"
            value={issue.dueDate}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />

          {/* Story Points */}
          <input
            type="number"
            name="storyPoints"
            placeholder="Story Points"
            value={issue.storyPoints}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              {loading ? "Creating..." : "Create Issue"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}