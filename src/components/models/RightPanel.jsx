export function RightPanel({ state, setState, users, usersLoading,epics=[] }) {
  return (
    <div className="space-y-3">
      <select value={state.status} onChange={e => setState(prev => ({ ...prev, status: e.target.value }))} className="border p-2 rounded w-full">
        <option>TODO</option>
        <option>IN_PROGRESS</option>
        <option>IN_REVIEW</option>
        <option>DONE</option>
      </select>

      <select value={state.priority} onChange={e => setState(prev => ({ ...prev, priority: e.target.value }))} className="border p-2 rounded w-full">
        <option>LOW</option>
        <option>MEDIUM</option>
        <option>HIGH</option>
      </select>

      <select value={state.type} onChange={e => setState(prev => ({ ...prev, type: e.target.value }))} className="border p-2 rounded w-full">
        <option>STORY</option>
        <option>TASK</option>
        <option>BUG</option>
      </select>

      <input type="number" value={state.storyPoints} onChange={e => setState(prev => ({ ...prev, storyPoints: e.target.value }))} placeholder="Story Points" className="border p-2 rounded w-full" />

      <input type="date" value={state.dueDate} onChange={e => setState(prev => ({ ...prev, dueDate: e.target.value }))} className="border p-2 rounded w-full" />
      <div>
  <label className="text-sm text-gray-500">Epic</label>

  <select
    value={state.epicId || ""}
    onChange={(e) =>
      setState((prev) => ({
        ...prev,
        epicId: e.target.value || null,
      }))
    }
    className="w-full border rounded px-2 py-1 mt-1"
  >
    <option value="">No Epic</option>

    {epics.map((epic) => (
      <option key={epic.id} value={epic.id}>
        {epic.name}
      </option>
    ))}
  </select>
       </div>
      <select value={state.assigneeId} onChange={e => setState(prev => ({ ...prev, assigneeId: e.target.value }))} className="border p-2 rounded w-full">
        <option value="">Unassigned</option>
        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
      </select>
    </div>
  );
}