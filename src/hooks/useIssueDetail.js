import { useState, useEffect } from "react";
import IssueService from "../services/IssueService";
import WorkspaceService from "../services/WorkspaceService";
import CommentService from "../services/CommentService";
import { useAuth } from "../context/AuthContext";

export default function useIssueDetail(issue, workspaceId) {
  const { token, user } = useAuth();

  // ================= ISSUE STATE =================
  const [state, setState] = useState({
    title: "",
    description: "",
    type: "TASK",
    status: "TODO",
    priority: "LOW",
    assigneeId: "",
    storyPoints: "",
    dueDate: "",
    epicId: "", // ✅ handled via useEffect
  });

  // ================= USERS & COMMENTS =================
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);
  const [commentsLoading, setCommentsLoading] = useState(false);

  // ================= LOAD ISSUE INTO STATE =================
  useEffect(() => {
    if (issue) {
      setState({
        title: issue.title || "",
        description: issue.description || "",
        type: issue.type || "TASK",
        status: issue.status || "TODO",
        priority: issue.priority || "LOW",
        assigneeId: issue.assignee?.id || "", 
        storyPoints: issue.storyPoints || "",
        dueDate: issue.dueDate || "",
        epicId: issue.epic?.id || null, 
      });
    }
  }, [issue]);

  // ================= LOAD USERS =================
  useEffect(() => {
    if (workspaceId) {
      setUsersLoading(true);

      WorkspaceService.getMembersOfWorkspace(workspaceId, token)
        .then(res =>
          setUsers(
            res.map(u => ({
              id: u.userId,
              name: u.name,
              email: u.email,
            }))
          )
        )
        .catch(console.error)
        .finally(() => setUsersLoading(false));
    }
  }, [workspaceId, token]);

  // ================= LOAD COMMENTS =================
  useEffect(() => {
    if (issue?.id) {
      setCommentsLoading(true);

      CommentService.getComments(issue.id, token)
        .then(res => setComments(res || []))
        .catch(console.error)
        .finally(() => setCommentsLoading(false));
    }
  }, [issue, token]);

  // ================= ADD COMMENT =================
  const addComment = async (content, files = [], mentionedUserIds = []) => {
    if (!content.trim() && files.length === 0) return;

    try {
      const created = await CommentService.addCommentWithFiles(
        issue.id,
        user.userId,
        content,
        mentionedUserIds,
        files,
        token
      );

      setComments(prev => [...prev, created]);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= DELETE COMMENT =================
  const deleteComment = async (id) => {
    try {
      await CommentService.deleteComment(issue.id, id, token);
      setComments(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ================= UPDATE COMMENT =================
  const updateComment = async (id, content) => {
    try {
      const updated = await CommentService.updateComment(
        issue.id,
        id,
        content,
        token
      );

      setComments(prev =>
        prev.map(c => (c.id === id ? updated : c))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // ================= SAVE ISSUE =================
  const saveIssue = async (onUpdated) => {
    setLoading(true);

    try {
      const payload = {
        title: state.title,
        description: state.description,
        type: state.type,
        priority: state.priority,
        storyPoints: state.storyPoints,
        dueDate: state.dueDate,
      };

      await Promise.all([
        // ✅ Status update
        state.status !== issue.status
          ? IssueService.updateStatus(workspaceId, issue.id, state.status)
          : null,

        // ✅ Basic fields
        IssueService.updateIssue(workspaceId, issue.id, payload),

        // ✅ Assignee update
        state.assigneeId !== (issue.assignee?.id || "")
          ? IssueService.assignIssue(workspaceId, issue.id, state.assigneeId)
          : null,

        // ✅ Epic update (NEW)
        state.epicId !== (issue.epic?.id || "")
          ? IssueService.updateEpic(workspaceId, issue.id, state.epicId)
          : null,

      ].filter(Boolean));

      // Update UI state
      const selectedUser =
        users.find(u => u.id === state.assigneeId) || null;

      onUpdated?.({
        ...issue,
        ...state,
        assignee: selectedUser,
      });

    } catch (err) {
      console.error("Failed to save issue:", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    state,
    setState,
    users,
    usersLoading,
    comments,
    commentsLoading,
    loading,
    addComment,
    saveIssue,
    deleteComment,
    updateComment,
  };
}