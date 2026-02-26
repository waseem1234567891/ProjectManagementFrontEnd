export default function KanbanWorkspace({ workspace }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{workspace.name}</h1>
      <p className="text-gray-600">Kanban board</p>

      {/* Columns: Todo | In Progress | Done */}
    </div>
  );
}
