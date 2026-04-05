import axios from "axios";

// Axios instance (same pattern as IssueService)
const api = axios.create({
  baseURL: "http://localhost:8585",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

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

  // ================= OPTIONAL: LIMIT RESULTS =================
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