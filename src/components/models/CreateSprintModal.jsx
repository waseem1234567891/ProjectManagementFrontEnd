import { useState } from "react";
import SprintService from "../../services/SprintService";
import { useAuth } from "../../context/AuthContext";
import { useRefreshContext } from "../../context/RefreshContext";

export default function CreateSprintModal({
  isOpen,
  onClose,
  workspaceId,
  onCreate,
}) {
  const { token } = useAuth();
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const {triggerIssueRefresh}=useRefreshContext();

  if (!isOpen) return null;

  const handleCreate = async () => {
    const sprint = await SprintService.createSprint(
      workspaceId,
      { name, startDate, endDate },
      token
    );

    onCreate(sprint);
    triggerIssueRefresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="bg-white p-6 rounded-xl w-96 shadow">

        <h2 className="text-xl font-semibold mb-4">
          Create Sprint
        </h2>

        <input
          placeholder="Sprint name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose}>Cancel</button>

          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Create
          </button>
        </div>

      </div>
    </div>
  );
}