import api from "../services/Api";

class SprintService {

  // ================= CREATE SPRINT =================
  static async createSprint(workspaceId, sprintData) {
    try {
      const response = await api.post(
        `/workspace/${workspaceId}/sprints`,
        sprintData
      );
      return response.data;
    } catch (error) {
      console.error("Create sprint error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET ALL SPRINTS =================
  static async getSprints(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/sprints`
      );
      return response.data;
    } catch (error) {
      console.error("Get sprints error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= GET ACTIVE SPRINT =================
  static async getActiveSprint(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/sprints/active`
      );
      return response.data;
    } catch (error) {
      console.error("Get active sprint error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= START SPRINT =================
  static async startSprint(workspaceId, sprintId) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/sprints/${sprintId}/start`
      );
      return response.data;
    } catch (error) {
      console.error("Start sprint error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= COMPLETE SPRINT =================
  static async completeSprint(workspaceId, sprintId) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/sprints/${sprintId}/complete`
      );
      return response.data;
    } catch (error) {
      console.error("Complete sprint error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= UPDATE SPRINT =================
  static async updateSprint(workspaceId, sprintId, updatedSprint) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/sprints/${sprintId}`,
        updatedSprint
      );
      return response.data;
    } catch (error) {
      console.error("Update sprint error:", error);
      throw error.response?.data || error;
    }
  }

  // ================= DELETE SPRINT =================
  static async deleteSprint(workspaceId, sprintId) {
    try {
      await api.delete(
        `/workspace/${workspaceId}/sprints/${sprintId}`
      );
    } catch (error) {
      console.error("Delete sprint error:", error);
      throw error.response?.data || error;
    }
  }

}

export default SprintService;