import api from "../services/Api";

const handleError = (error, message) => {
  console.error(message, error);
  throw error.response?.data || error;
};

class IssueService {

  static async createIssue(workspaceId, issueData) {
    try {
      const res = await api.post(
        `/workspace/${workspaceId}/issues`,
        issueData
      );
      return res.data;
    } catch (error) {
      handleError(error, "Create issue error:");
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

  static async getBacklogIssues(workspaceId) {
    try {
      const res = await api.get(
        `/workspace/${workspaceId}/issues/backlog`
      );
      return res.data;
    } catch (error) {
      handleError(error, "Get backlog error:");
    }
  }

  static async getAllIssuesOfWorkspace(workspaceId) {
    try {
      const res = await api.get(
        `/workspace/${workspaceId}/issues`
      );
      return res.data;
    } catch (error) {
      handleError(error, "Get all issues error:");
    }
  }

  static async getIssuesBySprint(workspaceId, sprintId) {
    try {
      const res = await api.get(
        `/workspace/${workspaceId}/issues/sprint/${sprintId}`
      );
      return res.data;
    } catch (error) {
      handleError(error, "Get sprint issues error:");
    }
  }





  
  static async getIssueById(workspaceId, issueId) {
    try {
      const res = await api.get(
        `/workspace/${workspaceId}/issues/${issueId}`
      );
      return res.data;
    } catch (error) {
      handleError(error, "Get issue error:");
    }
  }

  static async updateStatus(workspaceId, issueId, status) {
    try {
      const res = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/status`,
        null,
        { params: { status } }
      );
      return res.data;
    } catch (error) {
      handleError(error, "Update status error:");
    }
  }

  static async updatePriority(workspaceId, issueId, priority) {
    try {
      const res = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/priority`,
        null,
        { params: { priority } }
      );
      return res.data;
    } catch (error) {
      handleError(error, "Update priority error:");
    }
  }

  static async updateType(workspaceId, issueId, type) {
    try {
      const res = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/type`,
        null,
        { params: { type } }
      );
      return res.data;
    } catch (error) {
      handleError(error, "Update type error:");
    }
  }

  static async updateStoryPoints(workspaceId, issueId, storyPoints) {
    try {
      const res = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/story-points`,
        null,
        { params: { storyPoints } }
      );
      return res.data;
    } catch (error) {
      handleError(error, "Update story points error:");
    }
  }

  static async updateDueDate(workspaceId, issueId, dueDate) {
    try {
      const res = await api.patch(
        `/workspace/${workspaceId}/issues/${issueId}/due-date`,
        { dueDate }
      );
      return res.data;
    } catch (error) {
      handleError(error, "Update due date error:");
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


  static async deleteIssue(workspaceId, issueId) {
    try {
      await api.delete(
        `/workspace/${workspaceId}/issues/${issueId}`
      );
    } catch (error) {
      handleError(error, "Delete issue error:");
    }
  }

  static async createSubtask(workspaceId, parentId, subtaskData) {
  try {
    const res = await api.post(
      `/workspace/${workspaceId}/issues/${parentId}/subtasks`,
      subtaskData
    );
    return res.data;
  } catch (error) {
    handleError(error, "Create subtask error:");
  }
}

static async moveToBacklog(workspaceId, issueId) {
  try {
    const res = await api.patch(
      `/workspace/${workspaceId}/issues/${issueId}/sprint`,
      { sprintId: null }
    );
    return res.data;
  } catch (error) {
    handleError(error, "Move to backlog error:");
  }
}

static async getAllIssuesOfWorkspaceUsingPagination(
  workspaceId,
  page = 0,
  size = 10,
  sortBy = "createdAt"
) {
  try {
    const res = await api.get(
      `/workspace/${workspaceId}/issues/pagination`,
      {
        params: {
          page,
          size,
          sortBy,
        },
      }
    );

    return res.data;
  } catch (error) {
    handleError(error, "Get paginated issues error:");
  }
}
}

export default IssueService;