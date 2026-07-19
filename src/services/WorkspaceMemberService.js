import api from "../services/Api";

class WorkspaceMemberService {

  // ================= GET MEMBERS =================
  static async getMembers(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/members`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspace members:", error);
      throw error.response?.data || error;
    }
  }

  // ================= REMOVE MEMBER =================
  static async removeMember(workspaceId, memberId) {
    try {
      const response = await api.delete(
        `/members/remove/${workspaceId}/${memberId}`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to remove member:", error);
      throw error.response?.data || error;
    }
  }

  // ================= CHANGE ROLE =================
  static async changeRole(memberId, role) {
    try {
      const response = await api.put(
        `/workspace/member/${memberId}/role`,
        { role }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to change member role:", error);
      throw error.response?.data || error;
    }
  }
}

export default WorkspaceMemberService;