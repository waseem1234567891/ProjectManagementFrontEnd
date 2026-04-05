export default function WorkspaceSidebar({
  workspaces,
  selectedWorkspace,
  onSelectWorkspace,
  onCreateWorkspace,
  loading,
}) {
  return (
    <aside className="w-48 bg-white shadow-md p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-4">Your Workspaces</h2>

      <div className="flex-1 overflow-y-auto">
        {workspaces.length === 0 && !loading ? (
          <p className="text-gray-500 text-sm">No workspaces yet</p>
        ) : (
          workspaces.map((ws) => (
            <div
              key={ws.id}
              onClick={() => onSelectWorkspace(ws)}
              className={`p-2 mb-2 rounded cursor-pointer transition ${
                selectedWorkspace?.id === ws.id
                  ? "bg-blue-100"
                  : "hover:bg-blue-50"
              }`}
            >
              <div className="font-medium">{ws.name}</div>

              {ws.type && (
                <span className="text-xs text-gray-500">
                  {ws.type.replace("_", " ")}
                </span>
              )}
            </div>
          ))
        )}
      </div>

      <button
        onClick={onCreateWorkspace}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Create Workspace
      </button>
    </aside>
  );
}