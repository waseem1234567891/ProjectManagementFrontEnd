export default function SprintCard({ sprint, onStart, onEdit, onDelete, disableStart }) {
  return (
    <div className="bg-white border rounded-xl shadow p-3 flex justify-between items-center">
      
      {/* Sprint Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
        <h3 className="font-semibold text-md">{sprint.name}</h3>
        <p className="text-sm text-gray-500 sm:ml-2">
          {sprint.startDate} → {sprint.endDate}
        </p>
        {sprint.status === "ACTIVE" && (
          <span className="text-green-600 font-medium ml-2">Active</span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {sprint.status !== "ACTIVE" && (
          <button
            onClick={() => onStart(sprint.id)}
            disabled={disableStart || sprint.status === "active"}
            className={`px-2 py-1 text-sm rounded ${
              disableStart || sprint.status === "active"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            Start
          </button>
        )}

        <button
          onClick={() => onEdit(sprint)}
          className="px-2 py-1 text-sm text-yellow-600 hover:underline rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(sprint.id)}
          className="px-2 py-1 text-sm text-red-600 hover:underline rounded"
        >
          Delete
        </button>
      </div>

    </div>
  );
}