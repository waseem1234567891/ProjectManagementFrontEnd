import axios from "axios";

// Base URL for workspace endpoints
const API_BASE_URL_WORKSPACE = "http://localhost:8585";

class WorkspaceService {
  // Create a new workspace
  // Create a new workspace
  static async createWorkspace(workspaceData, token) {
    try {
      const response = await axios.post(
        `${API_BASE_URL_WORKSPACE}/user/create-workspace`,
        workspaceData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to create workspace:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Get all workspaces for the current user
  static async getMyWorkspaces(token) {
    try {
      const response = await axios.get(`http://localhost:8585/workspace/my`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspaces:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Get workspace by ID
  static async getWorkspaceById(workspaceId, token) {
    try {
      const response = await axios.get(`${API_BASE_URL_WORKSPACE}/user/workspace/${workspaceId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspace:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Invite a user to workspace
  static async inviteUser(workspaceId, invitationData, token) {
    try {
      const response = await axios.post(
        `${API_BASE_URL_WORKSPACE}/workspace/${workspaceId}/invitaion`,
        invitationData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to invite user:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Accept workspace invitation
  static async acceptInvitation(token) {
    try {
      const response = await axios.post(
        `${API_BASE_URL_WORKSPACE}/user/accept`,
        null,
        {
          params: { token },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to accept invitation:", error);
      throw error.response ? error.response.data : error;
    }
  }

    // Get Members of workspace by id
  static async getMembersOfWorkspace(workspaceId, token) {
    try {
      const response = await axios.get(`${API_BASE_URL_WORKSPACE}/workspace/${workspaceId}/members`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to fetch workspace:", error);
      throw error.response ? error.response.data : error;
    }
  }
  //delete a workspace
static async deleteWorkspace(workspaceId, token) {
  try {
    const response = await axios.delete(
      `${API_BASE_URL_WORKSPACE}/workspace/${workspaceId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Failed to delete workspace:", error);
    throw error.response ? error.response.data : error;
  }
}

//update a workspace

static async updateWorkspace(workspaceId, updatedData, token) {
  try {
    const response = await axios.put(
      `${API_BASE_URL_WORKSPACE}/workspace/${workspaceId}`,
      updatedData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Failed to update workspace:", error);
    throw error.response ? error.response.data : error;
  }
}
  
}

export default WorkspaceService;
