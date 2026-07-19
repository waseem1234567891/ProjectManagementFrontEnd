import api from "../services/Api";

class WorkspaceService {

  // ================= CREATE WORKSPACE =================
  static async createWorkspace(workspaceData) {
    try {
      const response = await api.post(
        `/user/create-workspace`,
        workspaceData
      );
      return response.data;
    } catch (error) {
      console.error("Failed to create workspace:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET MY WORKSPACES =================
  static async getMyWorkspaces() {
    try {
      const response = await api.get(`/workspace/my`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspaces:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET WORKSPACE BY ID =================
  static async getWorkspaceById(workspaceId) {
    try {
      const response = await api.get(
        `/user/workspace/${workspaceId}`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspace:", error);
      throw error.response?.data || error;
    }
  }

  // ================= INVITE USER =================
  static async inviteUser(workspaceId, invitationData) {
    try {
      const response = await api.post(
        `/workspace/${workspaceId}/invitaion`,
        invitationData
      );
      return response.data;
    } catch (error) {
      console.error("Failed to invite user:", error);
      throw error.response?.data || error;
    }
  }

  // ================= ACCEPT INVITATION =================
  static async acceptInvitation(token) {
    try {
      const response = await api.post(
        `/user/accept`,
        null,
        {
          params: { token },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to accept invitation:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET MEMBERS =================
  static async getMembersOfWorkspace(workspaceId) {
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

  // ================= DELETE WORKSPACE =================
  static async deleteWorkspace(workspaceId) {
    try {
      const response = await api.delete(
        `/workspace/${workspaceId}`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to delete workspace:", error);
      throw error.response?.data || error;
    }
  }

  // ================= UPDATE WORKSPACE =================
  static async updateWorkspace(workspaceId, updatedData) {
    try {
      const response = await api.put(
        `/workspace/${workspaceId}`,
        updatedData
      );
      return response.data;
    } catch (error) {
      console.error("Failed to update workspace:", error);
      throw error.response?.data || error;
    }
  }


    // ================= GET WORKSPACE REPORT =================
  static async getWorkspaceReport(workspaceId) {
    try {
      const response = await api.get(
        `/reports/workspace/${workspaceId}`
      );
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspace report:", error);
      throw error.response?.data || error;
    }
  }
}

export default WorkspaceService;