import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import WorkspaceService from "../services/WorkspaceService";

export default function useWorkspaceMembers(workspaceId) {
  const { token } = useAuth();

  const [members, setMembers] = useState([]);
  const [loadingMembers, setLoadingMembers] = useState(true);

  const loadMembers = async () => {
    if (!workspaceId || !token) return;

    try {
      const data = await WorkspaceService.getMembersOfWorkspace(
        
        workspaceId,token
      );
      setMembers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMembers(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, [workspaceId]);

  return {
    members,
    loadingMembers,
    refreshMembers: loadMembers,
  };
}