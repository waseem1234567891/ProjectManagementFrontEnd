import api from "../services/Api";

class EpicService {

  // ================= CREATE EPIC =================
  static async createEpic(workspaceId, data) {
    try {
      const res = await api.post(
        `/workspace/${workspaceId}/epics`,
        data
      );
      return res.data;
    } catch (error) {
      console.error("Create epic error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET EPICS =================
  static async getEpics(workspaceId) {
    try {
      const res = await api.get(
        `/workspace/${workspaceId}/epics`
      );
      return res.data;
    } catch (error) {
      console.error("Get epics error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= ASSIGN ISSUE TO EPIC =================
  static async assignEpic(workspaceId, issueId, epicId) {
    try {
      const res = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/epic`,
        null,
        {
          params: { epicId }
        }
      );
      return res.data;
    } catch (error) {
      console.error("Assign epic error:", error);
      throw error.response?.data || error;
    }
  }

}

export default EpicService;