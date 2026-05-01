export default function FilterBar({ filters, setFilters, users = [],epics = [] }) {
  return (
    <div className="flex flex-wrap gap-3 mb-4 bg-white p-3 rounded-xl shadow">
      {/* Search */}
      <input
        type="text"
        placeholder="Search issues..."
        value={filters.search}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, search: e.target.value }))
        }
        className="border px-3 py-1 rounded w-48"
      />

      {/* Status */}
      <select
        value={filters.status}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, status: e.target.value }))
        }
        className="border px-2 py-1 rounded"
      >
        <option value="ALL">All Status</option>
        <option value="TODO">Todo</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>

   {/* Epic */}
<select
  value={filters.epic}
  onChange={(e) =>
    setFilters((prev) => ({ ...prev, epic: e.target.value }))
  }
  className="border px-2 py-1 rounded"
>
  <option value="ALL">All Epics</option>
  {epics.map((epic) => (
    <option key={epic.id} value={epic.id}>
      {epic.name}
    </option>
  ))}
</select>

      {/* Priority */}
      <select
        value={filters.priority}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, priority: e.target.value }))
        }
        className="border px-2 py-1 rounded"
      >
        <option value="ALL">All Priority</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>

      {/* Assignee */}
      <select
        value={filters.assignee}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, assignee: e.target.value }))
        }
        className="border px-2 py-1 rounded"
      >
        <option value="ALL">All Assignees</option>
        {users.map((member) => (
          <option key={member.userId} value={member.userId}>
            {member.name}
          </option>
        ))}
      </select>

      {/* Reset */}
      <button
        onClick={() =>
          setFilters({
            status: "ALL",
            assignee: "ALL",
            priority: "ALL",
            search: "",
            epic: "ALL",
          })
        }
        className="ml-auto text-sm text-gray-500 hover:text-black"
      >
        Reset
      </button>
    </div>
  );
}