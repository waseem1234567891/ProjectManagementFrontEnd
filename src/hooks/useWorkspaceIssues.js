import { useState, useEffect, useCallback, useMemo } from "react";
import IssueService from "../services/IssueService";

export default function useWorkspaceIssues(workspaceId,page = null,
  size = null,
  sortBy = "createdAt") {
  const [allIssues, setAllIssues] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isPaginationEnabled = page !== null && size !== null;

  // ================= FETCH =================
  const fetchIssues = useCallback(async () => {
    if (!workspaceId) return;

    try {
      setLoading(true);
      const data = isPaginationEnabled
        ? await IssueService.getAllIssuesOfWorkspaceUsingPagination(
            workspaceId,
            page,
            size,
            sortBy
          )
        : await IssueService.getAllIssuesOfWorkspace(workspaceId);

      const issues = isPaginationEnabled ? data?.content : data;

      setAllIssues((issues || []).filter((i) => i && i.id));
      setTotalPages(data?.totalPages || 0);
      setTotalElements(data?.totalElements || 0);
      setError(null);
    } catch (err) {
      console.error("Fetch issues error:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [workspaceId, page, size, sortBy, isPaginationEnabled]);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  // ================= UPDATE ISSUE =================
  const updateIssue = async (issueId, updates) => {
    try {
      // Optimistic update
      setAllIssues(prev =>
        prev.map(issue => (issue.id === issueId ? { ...issue, ...updates } : issue))
      );
      await IssueService.updateIssue(workspaceId, issueId, updates);
    } catch (err) {
      console.error("Update failed, reverting...", err);
      fetchIssues(); // fallback
    }
  };

  // ================= DELETE ISSUE =================
  const deleteIssue = async (issueId) => {
    try {
      setAllIssues(prev => prev.filter(issue => issue.id !== issueId));
      await IssueService.deleteIssue(workspaceId, issueId);
    } catch (err) {
      console.error("Delete failed, reverting...", err);
      fetchIssues();
    }
  };

  // ================= CREATE ISSUE =================
  const createIssue = async (issueData) => {
    try {
      const newIssue = await IssueService.createIssue(workspaceId, issueData);
      setAllIssues(prev => [newIssue, ...prev]);
    } catch (err) {
      console.error("Create issue error:", err);
      throw err;
    }
  };

  // ================= FILTERED VIEWS =================
  const getIssuesBySprint = useCallback(
    (sprintId) => allIssues.filter(issue => issue.sprintId === sprintId),
    [allIssues]
  );

 const getBacklogIssues = useCallback(
  () => allIssues.filter(issue => !issue.sprintId),
  [allIssues]
);

const moveToBacklog = async (issueId) => {
  try {
    // optimistic update
    setAllIssues((prev) =>
      prev.map((issue) =>
        issue.id === issueId
          ? { ...issue, sprintId: null }
          : issue
      )
    );

    await IssueService.moveToBacklog(workspaceId, issueId);
  } catch (err) {
    console.error("Move to backlog failed:", err);
    fetchIssues(); // rollback
  }
};
 return {
    allIssues,
    totalPages,
    totalElements,
    loading,
    error,
    fetchIssues,
    updateIssue,
    deleteIssue,
    createIssue,
    getIssuesBySprint,
    getBacklogIssues,
    moveToBacklog,
  };
}