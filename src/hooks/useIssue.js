import { useState, useEffect, useCallback, useRef } from "react";
import IssueService from "../services/IssueService";
import { useAuth } from "../context/AuthContext";

export default function useIssue(issueId, workspaceId) {
  const { token } = useAuth();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestRef = useRef(0);

  const fetchIssue = useCallback(async () => {
    if (!issueId || !workspaceId) return;

    const requestId = ++requestRef.current;

    setLoading(true);
    setError(null);

    try {
      const data = await IssueService.getIssueById(
        workspaceId,
        issueId,
        token
      );

      if (requestRef.current === requestId) {
        setIssue(data);
      }

      return data;
    } catch (err) {
      console.error("Failed to fetch issue:", err);
      setError(err);
    } finally {
      if (requestRef.current === requestId) {
        setLoading(false);
      }
    }
  }, [issueId, workspaceId, token]);

  useEffect(() => {
    fetchIssue();
  }, [fetchIssue]);

  return {
    issue,
    loading,
    error,
    fetchIssue,
    setIssue,
  };
}