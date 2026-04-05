import { useEffect, useState, useCallback } from "react";
import IssueService from "../services/IssueService";

export default function useWorkspaceIssues(workspaceId) {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ================= FETCH =================
  const fetchIssues = useCallback(async () => {
    if (!workspaceId) return;

    try {
      setLoading(true);
      const data = await IssueService.getAllIssuesOfWorkspace(workspaceId);
      setIssues(data);
      setError(null);
    } catch (err) {
      console.error("Fetch issues error:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  // ================= UPDATE ISSUE =================
  const updateIssue = async (issueId, updates) => {
    try {
      // ⚡ Optimistic update
      setIssues((prev) =>
        prev.map((issue) =>
          issue.id === issueId ? { ...issue, ...updates } : issue
        )
      );

      await IssueService.updateIssue(workspaceId, issueId, updates);

    } catch (err) {
      console.error("Update failed, reverting...", err);
      fetchIssues(); // fallback (re-sync)
    }
  };

  // ================= DELETE ISSUE =================
  const deleteIssue = async (issueId) => {
    try {
      // optimistic remove
      setIssues((prev) =>
        prev.filter((issue) => issue.id !== issueId)
      );

      await IssueService.deleteIssue(workspaceId, issueId);

    } catch (err) {
      console.error("Delete failed, reverting...", err);
      fetchIssues();
    }
  };

  // ================= CREATE ISSUE =================
  const createIssue = async (issueData) => {
    try {
      const newIssue = await IssueService.createIssue(
        workspaceId,
        issueData
      );

      setIssues((prev) => [newIssue, ...prev]);

    } catch (err) {
      console.error("Create issue error:", err);
      throw err;
    }
  };

  return {
    issues,
    loading,
    error,
    fetchIssues,
    updateIssue,
    deleteIssue,
    createIssue,
  };
}