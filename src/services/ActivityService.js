import api from "../services/Api";

class ActivityService {

  // ================= GET WORKSPACE ACTIVITY =================
  static async getWorkspaceActivity(workspaceId) {
    try {
      const response = await api.get(
        `/workspaces/${workspaceId}/activity`
      );

      return response.data;

    } catch (error) {
      console.error("Get activity error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET RECENT ACTIVITY =================
  static async getRecentActivity(workspaceId, limit = 10) {
    try {
      const response = await api.get(
        `/workspaces/${workspaceId}/activity`,
        {
          params: { limit }
        }
      );

      return response.data;

    } catch (error) {
      console.error("Get recent activity error:", error);
      throw error.response?.data || error;
    }
  }

}

export default ActivityService;