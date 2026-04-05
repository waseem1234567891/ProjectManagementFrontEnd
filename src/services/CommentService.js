import axios from "axios";

const API_BASE = "http://localhost:8585/api/issues";

const CommentService = {

  // 🔹 Get all comments for an issue
  getComments: async (issueId, token) => {
    try {
      const res = await axios.get(`${API_BASE}/${issueId}/comments`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return res.data;
    } catch (err) {
      console.error("Error fetching comments:", err);
      throw err;
    }
  },

  // 🔹 Add a new comment
  addComment: async (issueId, authorId, content, token) => {
    try {
      const res = await axios.post(
        `${API_BASE}/${issueId}/comments`,
        {
          authorId,
          content
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return res.data;
    } catch (err) {
      console.error("Error adding comment:", err);
      throw err;
    }
  },

  // 🔹 Update comment
  updateComment: async (issueId,commentId, content, token) => {
    try {
      const res = await axios.put(
        `http://localhost:8585/api/issues/${issueId}/comments/${commentId}`,
        { content },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return res.data;
    } catch (err) {
      console.error("Error updating comment:", err);
      throw err;
    }
  },

  // 🔹 Delete comment
  deleteComment: async (issueId,commentId, token) => {
    try {
      await axios.delete(
        `http://localhost:8585/api/issues/${issueId}/comments/${commentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
    } catch (err) {
      console.error("Error deleting comment:", err);
      throw err;
    }
  },

 addCommentWithFiles: async (
  issueId,
  authorId,
  content,
  mentionedUserIds,
  files,
  token
) => {
  const formData = new FormData();

  // ✅ Build DTO
  const dto = {
    content,
    mentionedUserIds
  };

  // ✅ Send DTO as JSON
  formData.append(
    "dto",
    new Blob([JSON.stringify(dto)], { type: "application/json" })
  );

  // ✅ Files
  files.forEach((file) => {
    formData.append("files", file);
  });

  const res = await axios.post(
    `http://localhost:8585/api/issues/${issueId}/comments?authorId=${authorId}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`
        // ❌ DO NOT set Content-Type manually
      }
    }
  );

  return res.data;
},

// 🔹 Download attachment for a specific issue
downloadAttachment: async (issueId, attachmentId, token) => {
  try {
    const res = await axios.get(
      `http://localhost:8585/api/issues/${issueId}/comments/attachments/${attachmentId}`,
      {
        responseType: "blob", // important for files
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Create a blob URL for frontend usage
    return window.URL.createObjectURL(res.data);
  } catch (err) {
    console.error("Error downloading attachment:", err);
    throw err;
  }
}

};

export default CommentService;