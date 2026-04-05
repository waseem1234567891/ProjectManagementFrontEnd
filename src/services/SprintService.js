import axios from "axios";

// Axios instance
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

class SprintService {

  // ✅ Create Sprint
  static async createSprint(workspaceId, sprintData) {
    try {
      const response = await api.post(
        `/workspace/${workspaceId}/sprints`,
        sprintData
      );
      return response.data;
    } catch (error) {
      console.error("Create sprint error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // ✅ Get All Sprints
  static async getSprints(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/sprints`
      );
      return response.data;
    } catch (error) {
      console.error("Get sprints error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // ✅ Get Active Sprint
  static async getActiveSprint(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/sprints/active`
      );
      return response.data;
    } catch (error) {
      console.error("Get active sprint error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // ✅ Start Sprint
  static async startSprint(workspaceId, sprintId) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/sprints/${sprintId}/start`
      );
      return response.data;
    } catch (error) {
      console.error("Start sprint error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // ✅ Complete Sprint
  static async completeSprint(workspaceId, sprintId) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/sprints/${sprintId}/complete`
      );
      return response.data;
    } catch (error) {
      console.error("Complete sprint error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // ✅ Delete Sprint
  static async deleteSprint(workspaceId, sprintId) {
    try {
      await api.delete(
        `/workspace/${workspaceId}/sprints/${sprintId}`
      );
    } catch (error) {
      console.error("Delete sprint error:", error);
      throw error.response ? error.response.data : error;
    }
  }

    // ✅ Edit Sprint
  static async updateSprint(workspaceId, sprintId, updatedSprint) {
    try {
       const response = await api.patch(
        `/workspace/${workspaceId}/sprints/${sprintId}`,
        updatedSprint
      );
      return response.data;
    } catch (error) {
      console.error("Delete sprint error:", error);
      throw error.response ? error.response.data : error;
    }
  }
}

export default SprintService;