export function RightPanel({ state, setState, users = [], usersLoading, epics = [] }) {
  return (
    <div className="space-y-3">
      {/* Status */}
      <select
        value={state.status || ""}
        onChange={e => setState(prev => ({ ...prev, status: e.target.value || null }))}
        className="border p-2 rounded w-full"
      >
        <option value="">Select Status</option>
        <option value="TODO">TODO</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="IN_REVIEW">IN_REVIEW</option>
        <option value="DONE">DONE</option>
      </select>

      {/* Priority */}
      <select
        value={state.priority || ""}
        onChange={e => setState(prev => ({ ...prev, priority: e.target.value || null }))}
        className="border p-2 rounded w-full"
      >
        <option value="">Select Priority</option>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
      </select>

      {/* Type */}
      <select
        value={state.type || ""}
        onChange={e => setState(prev => ({ ...prev, type: e.target.value || null }))}
        className="border p-2 rounded w-full"
      >
        <option value="">Select Type</option>
        <option value="STORY">STORY</option>
        <option value="TASK">TASK</option>
        <option value="BUG">BUG</option>
      </select>

      {/* Story Points */}
      <input
        type="number"
        value={state.storyPoints ?? ""}
        onChange={e => setState(prev => ({ ...prev, storyPoints: e.target.value ? Number(e.target.value) : null }))}
        placeholder="Story Points"
        className="border p-2 rounded w-full"
      />

      {/* Due Date */}
      <input
        type="date"
        value={state.dueDate || ""}
        onChange={e => setState(prev => ({ ...prev, dueDate: e.target.value || null }))}
        className="border p-2 rounded w-full"
      />

      {/* Epic */}
      <div>
        <label className="text-sm text-gray-500">Epic</label>
        <select
          value={state.epicId || ""}
          onChange={e => setState(prev => ({ ...prev, epicId: e.target.value || null }))}
          className="w-full border rounded px-2 py-1 mt-1"
        >
          <option value="">No Epic</option>
          {epics.map(epic => (
            <option key={epic.id} value={epic.id}>
              {epic.name}
            </option>
          ))}
        </select>
      </div>

      {/* Assignee */}
      <select
        value={state.assigneeId || ""}
        onChange={e => setState(prev => ({ ...prev, assigneeId: e.target.value || null }))}
        className="border p-2 rounded w-full"
        disabled={usersLoading}
      >
        <option value="">Unassigned</option>
        {users.map(u => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>
    </div>
  );
}