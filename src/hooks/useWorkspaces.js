import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRefreshContext } from "../context/RefreshContext";
import WorkspaceService from "../services/WorkspaceService";

export default function useWorkspaces() {
  const { token } = useAuth();
  const { workspaceFlag } = useRefreshContext();

  const [workspaces, setWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadWorkspaces = async () => {
    if (!token) return;

    try {
      const wsList = await WorkspaceService.getMyWorkspaces(token);
      setWorkspaces(wsList);

      if (wsList.length > 0 && !selectedWorkspace) {
        setSelectedWorkspace(wsList[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkspaces();
  }, [token, workspaceFlag]);

  // DELETE WORKSPACE
  const deleteWorkspace = async (workspaceId) => {
    try {
      await WorkspaceService.deleteWorkspace(token, workspaceId);

      const updated = workspaces.filter((ws) => ws.id !== workspaceId);
      setWorkspaces(updated);

      if (selectedWorkspace?.id === workspaceId) {
        setSelectedWorkspace(updated[0] || null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // UPDATE WORKSPACE
  const updateWorkspace = async (workspaceId, data) => {
    try {
      const updatedWorkspace = await WorkspaceService.updateWorkspace(
        token,
        workspaceId,
        data
      );

      const updatedList = workspaces.map((ws) =>
        ws.id === workspaceId ? updatedWorkspace : ws
      );

      setWorkspaces(updatedList);

      if (selectedWorkspace?.id === workspaceId) {
        setSelectedWorkspace(updatedWorkspace);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return {
    workspaces,
    selectedWorkspace,
    setSelectedWorkspace,
    loading,
    loadWorkspaces,
    deleteWorkspace,
    updateWorkspace,
  };
}