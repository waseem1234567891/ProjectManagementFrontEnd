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
    epicId: null,
  });

  // ================= USERS & COMMENTS =================
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);
  const [commentsLoading, setCommentsLoading] = useState(false);

  // ================= RESET ISSUE STATE =================
  useEffect(() => {
    if (!issue?.id) return;

    let resolvedEpicId = null;

    if (issue.epic?.id) {
      resolvedEpicId = issue.epic.id;
    } else if (issue.parentIssue?.epic?.id) {
      resolvedEpicId = issue.parentIssue.epic.id;
    }

    setState({
      title: issue.title || "",
      description: issue.description || "",
      type: issue.type || "TASK",
      status: issue.status || "TODO",
      priority: issue.priority || "LOW",
      assigneeId: issue.assignee?.id || "",
      storyPoints: issue.storyPoints || "",
      dueDate: issue.dueDate || "",
      epicId: resolvedEpicId,
    });

    // reset comments when switching issue/subtask
    setComments([]);
  }, [issue?.id]); // ✅ FIXED (correct dependency)

  // ================= LOAD USERS =================
  useEffect(() => {
    if (!workspaceId) return;

    let isMounted = true;
    setUsersLoading(true);

    WorkspaceService.getMembersOfWorkspace(workspaceId, token)
      .then((res) => {
        if (!isMounted) return;

        setUsers(
          res.map((u) => ({
            id: u.userId,
            name: u.name,
            email: u.email,
          }))
        );
      })
      .catch(console.error)
      .finally(() => {
        if (isMounted) setUsersLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [workspaceId, token]);

  // ================= LOAD COMMENTS =================
  useEffect(() => {
    if (!issue?.id) return;

    let isMounted = true;
    setCommentsLoading(true);

    CommentService.getComments(issue.id, token)
      .then((res) => {
        if (isMounted) setComments(res || []);
      })
      .catch(console.error)
      .finally(() => {
        if (isMounted) setCommentsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [issue?.id, token]);

  // ================= ADD COMMENT =================
  const addComment = async (
    content,
    files = [],
    mentionedUserIds = []
  ) => {
    if (!content.trim() && files.length === 0) return;

    try {
      const created =
        await CommentService.addCommentWithFiles(
          issue.id,
          user.userId,
          content,
          mentionedUserIds,
          files,
          token
        );

      setComments((prev) => [...prev, created]);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= DELETE COMMENT =================
  const deleteComment = async (id) => {
    try {
      await CommentService.deleteComment(issue.id, id, token);

      setComments((prev) =>
        prev.filter((c) => c.id !== id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  // ================= UPDATE COMMENT =================
  const updateComment = async (id, content) => {
    try {
      const updated =
        await CommentService.updateComment(
          issue.id,
          id,
          content,
          token
        );

      setComments((prev) =>
        prev.map((c) =>
          c.id === id ? updated : c
        )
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

      await Promise.all(
        [
          state.status !== issue.status
            ? IssueService.updateStatus(
                workspaceId,
                issue.id,
                state.status
              )
            : null,

          IssueService.updateIssue(
            workspaceId,
            issue.id,
            payload
          ),

          state.assigneeId !== (issue.assignee?.id || "")
            ? IssueService.assignIssue(
                workspaceId,
                issue.id,
                state.assigneeId
              )
            : null,

          state.epicId !== (issue.epic?.id || "")
            ? IssueService.updateEpic(
                workspaceId,
                issue.id,
                state.epicId
              )
            : null,

          state.dueDate !== (issue.dueDate || "")
            ? IssueService.updateDueDate(
                workspaceId,
                issue.id,
                state.dueDate
              )
            : null,

          state.storyPoints !== (issue.storyPoints || "")
            ? IssueService.updateStoryPoints(
                workspaceId,
                issue.id,
                state.storyPoints
              )
            : null,
        ].filter(Boolean)
      );

      const selectedUser =
        users.find((u) => u.id === state.assigneeId) || null;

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