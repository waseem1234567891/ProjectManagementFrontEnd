import { useMemo, useState } from "react";

/**
 * Custom hook to filter issues based on status, priority, assignee, and search
 */
export default function useIssueFilters(issues = []) { // default empty array
  const [filters, setFilters] = useState({
    status: "ALL",
    assignee: "ALL",
    priority: "ALL",
    search: "",
    epic: "ALL",
  });

  const filteredIssues = useMemo(() => {
    return (issues || []).filter((issue) => {
      // Status filter
      if (filters.status !== "ALL" && issue.status !== filters.status) {
        return false;
      }
     
      // Epic filter
     // Epic filter
if (filters.epic !== "ALL" && issue.epic?.id !== filters.epic) {
  return false;
}

      // Priority filter
      if (filters.priority !== "ALL" && issue.priority !== filters.priority) {
        return false;
      }

      // Assignee filter
      if (filters.assignee !== "ALL") {
        const issueAssigneeId = issue.assigneeId || issue.assignee?.id;
        if (!issueAssigneeId) return false;
        if (String(issueAssigneeId) !== String(filters.assignee)) {
          return false;
        }
      }

      // Search filter
      if (filters.search && !issue.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [issues, filters]);

  return { filters, setFilters, filteredIssues };
}