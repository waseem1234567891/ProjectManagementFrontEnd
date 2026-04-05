import axios from "axios";

// ================= AXIOS INSTANCE =================
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8585",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ================= TOKEN HANDLER =================
const getToken = () => localStorage.getItem("token");

// ================= ERROR HANDLER =================
const handleError = (error, message) => {
  console.error(message, error);
  throw error.response?.data || error;
};

// ================= REQUEST INTERCEPTOR =================
api.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ================= RESPONSE INTERCEPTOR =================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized - consider redirecting to login");
    }
    return Promise.reject(error);
  }
);

// ================= ISSUE SERVICE =================
class IssueService {

  // ================= CREATE ISSUE =================
  static async createIssue(workspaceId, issueData) {
    try {
      const response = await api.post(
        `/workspace/${workspaceId}/issues`,
        issueData
      );
      return response.data;
    } catch (error) {
      handleError(error, "Create issue error:");
    }
  }

  // ================= BACKLOG =================
  static async getBacklogIssues(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/issues/backlog`
      );
      return response.data;
    } catch (error) {
      handleError(error, "Get backlog error:");
    }
  }

  // ================= ALL ISSUES =================
  static async getAllIssuesOfWorkspace(workspaceId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/issues`
      );
      return response.data;
    } catch (error) {
      handleError(error, "Get all issues error:");
    }
  }

  // ================= SPRINT ISSUES =================
  static async getIssuesBySprint(workspaceId, sprintId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/issues/sprint/${sprintId}`
      );
      return response.data;
    } catch (error) {
      handleError(error, "Get sprint issues error:");
    }
  }

  // ================= SINGLE ISSUE =================
  static async getIssueById(workspaceId, issueId) {
    try {
      const response = await api.get(
        `/workspace/${workspaceId}/issues/${issueId}`
      );
      return response.data;
    } catch (error) {
      handleError(error, "Get issue error:");
    }
  }

  // ================= MOVE ISSUE =================
  static async moveIssue(workspaceId, issueId, sprintId) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/move`,
        null,
        {
          params: { sprintId },
        }
      );
      return response.data;
    } catch (error) {
      handleError(error, "Move issue error:");
    }
  }

  // ================= STATUS =================
  static async updateStatus(workspaceId, issueId, status) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/status`,
        null,
        { params: { status } }
      );
      return response.data;
    } catch (error) {
      handleError(error, "Update status error:");
    }
  }

  // ================= PRIORITY =================
  static async updatePriority(workspaceId, issueId, priority) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/priority`,
        null,
        { params: { priority } }
      );
      return response.data;
    } catch (error) {
      handleError(error, "Update priority error:");
    }
  }

  // ================= TYPE =================
  static async updateType(workspaceId, issueId, type) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/type`,
        null,
        { params: { type } }
      );
      return response.data;
    } catch (error) {
      handleError(error, "Update type error:");
    }
  }

  // ================= STORY POINTS =================
  static async updateStoryPoints(workspaceId, issueId, storyPoints) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/story-points`,
        null,
        { params: { storyPoints } }
      );
      return response.data;
    } catch (error) {
      handleError(error, "Update story points error:");
    }
  }

  // ================= DUE DATE =================
  static async updateDueDate(workspaceId, issueId, dueDate) {
    try {
      const response = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/due-date`,
        null,
        { params: { dueDate } }
      );
      return response.data;
    } catch (error) {
      handleError(error, "Update due date error:");
    }
  }

  // ================= EPIC =================
  static async updateEpic(workspaceId, issueId, epicId) {
    try {
      const isRemove = epicId === null || epicId === undefined;

      const url = isRemove
        ? `/workspace/${workspaceId}/issues/${issueId}/epic/remove`
        : `/workspace/${workspaceId}/issues/${issueId}/epic`;

      const config = isRemove ? {} : { params: { epicId } };

      const response = await api.patch(url, null, config);

      return response.data;
    } catch (error) {
      handleError(error, "Update epic error:");
    }
  }

  // ================= ASSIGN =================
  static async assignIssue(workspaceId, issueId, assigneeId) {
    try {
      const url = assigneeId
        ? `/workspace/${workspaceId}/issues/${issueId}/assign/${assigneeId}`
        : `/workspace/${workspaceId}/issues/${issueId}/unassign`;

      const response = await api.put(url);

      return response.data;
    } catch (error) {
      handleError(error, "Assign issue error:");
    }
  }

  // ================= SMART UPDATE =================
  static async updateIssue(workspaceId, issueId, data) {
    try {
      const updates = [];

      if (data.status !== undefined) {
        updates.push(
          IssueService.updateStatus(workspaceId, issueId, data.status)
        );
      }

      if (data.priority !== undefined) {
        updates.push(
          IssueService.updatePriority(workspaceId, issueId, data.priority)
        );
      }

      if (data.type !== undefined) {
        updates.push(
          IssueService.updateType(workspaceId, issueId, data.type)
        );
      }

      if (data.storyPoints !== undefined) {
        updates.push(
          IssueService.updateStoryPoints(
            workspaceId,
            issueId,
            data.storyPoints
          )
        );
      }

      if (data.dueDate !== undefined) {
        updates.push(
          IssueService.updateDueDate(
            workspaceId,
            issueId,
            data.dueDate
          )
        );
      }

      if (data.epicId !== undefined) {
        updates.push(
          IssueService.updateEpic(workspaceId, issueId, data.epicId)
        );
      }

      if (data.assigneeId !== undefined) {
        updates.push(
          IssueService.assignIssue(
            workspaceId,
            issueId,
            data.assigneeId
          )
        );
      }

      await Promise.all(updates);

      return true;
    } catch (error) {
      handleError(error, "Update issue error:");
    }
  }

  // ================= DELETE =================
  static async deleteIssue(workspaceId, issueId) {
    try {
      await api.delete(
        `/workspace/${workspaceId}/issues/${issueId}`
      );
    } catch (error) {
      handleError(error, "Delete issue error:");
    }
  }
}

export default IssueService;