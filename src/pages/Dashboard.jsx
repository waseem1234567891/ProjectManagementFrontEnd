import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import CreateWorkspaceModal from "../components/models/CreateWorkspaceModal";
import WorkspaceService from "../services/WorkspaceService";
import WorkspacePage from "../pages/workspace/WorkspacePage";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { token } = useAuth();
  const [open, setOpen] = useState(false);
  const [workspaces, setWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;

    WorkspaceService.getMyWorkspaces(token)
      .then((wsList) => {
        setWorkspaces(wsList);
        // Optionally select the first workspace by default
        if (wsList.length > 0) setSelectedWorkspace(wsList[0]);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="flex h-full min-h-screen">
      {/* Left Sidebar */}
      <aside className="w-64 bg-white shadow p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-4">Your Workspaces</h2>

        <div className="flex-1 overflow-y-auto">
          {workspaces.map((ws) => (
            <div
              key={ws.id}
              className={`mb-2 p-2 rounded cursor-pointer ${
                selectedWorkspace?.id === ws.id ? "bg-blue-100" : "hover:bg-blue-50"
              }`}
              onClick={() => setSelectedWorkspace(ws)}
            >
              {ws.name}
              {ws.type && (
                <span className="ml-2 text-xs text-gray-500">
                  {ws.type.replace("_", " ")}
                </span>
              )}
            </div>
          ))}

          {workspaces.length === 0 && !loading && (
            <p className="text-gray-500 text-sm">No workspaces yet</p>
          )}
        </div>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition w-full"
        >
          Create Workspace
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
        {loading ? (
          <p>Loading workspaces...</p>
        ) : selectedWorkspace ? (
          <WorkspacePage workspace={selectedWorkspace} />
        ) : (
          <p className="text-gray-600">Select a workspace from the left menu</p>
        )}
      </div>

      {open && <CreateWorkspaceModal onClose={() => setOpen(false)} />}
    </div>
  );
}
