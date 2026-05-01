import api from "../services/Api";

const API_BASE = "/api/issues";

const CommentService = {

  // 🔹 Get all comments for an issue
  getComments: async (issueId) => {
    try {
      const res = await api.get(`${API_BASE}/${issueId}/comments`);
      return res.data;
    } catch (err) {
      console.error("Error fetching comments:", err);
      throw err;
    }
  },

  // 🔹 Add a new comment
  addComment: async (issueId, authorId, content) => {
    try {
      const res = await api.post(
        `${API_BASE}/${issueId}/comments`,
        {
          authorId,
          content
        }
      );
      return res.data;
    } catch (err) {
      console.error("Error adding comment:", err);
      throw err;
    }
  },

  // 🔹 Update comment
  updateComment: async (issueId, commentId, content) => {
    try {
      const res = await api.put(
        `${API_BASE}/${issueId}/comments/${commentId}`,
        { content }
      );
      return res.data;
    } catch (err) {
      console.error("Error updating comment:", err);
      throw err;
    }
  },

  // 🔹 Delete comment
  deleteComment: async (issueId, commentId) => {
    try {
      await api.delete(
        `${API_BASE}/${issueId}/comments/${commentId}`
      );
    } catch (err) {
      console.error("Error deleting comment:", err);
      throw err;
    }
  },

  // 🔥 Add comment with files (IMPORTANT PART)
  addCommentWithFiles: async (
    issueId,
    authorId,
    content,
    mentionedUserIds,
    files
  ) => {
    try {
      const formData = new FormData();

      const dto = {
        content,
        mentionedUserIds
      };

      formData.append(
        "dto",
        new Blob([JSON.stringify(dto)], { type: "application/json" })
      );

      files.forEach((file) => {
        formData.append("files", file);
      });

      const res = await api.post(
        `${API_BASE}/${issueId}/comments?authorId=${authorId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      return res.data;

    } catch (err) {
      console.error("Error adding comment with files:", err);
      throw err;
    }
  },

  // 🔹 Download attachment
  downloadAttachment: async (issueId, attachmentId) => {
    try {
      const res = await api.get(
        `${API_BASE}/${issueId}/comments/attachments/${attachmentId}`,
        {
          responseType: "blob"
        }
      );

      return window.URL.createObjectURL(res.data);

    } catch (err) {
      console.error("Error downloading attachment:", err);
      throw err;
    }
  }

};

export default CommentService;