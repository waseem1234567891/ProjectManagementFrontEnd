import { useState, useMemo } from "react";
import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";
import useIssueFilters from "../../hooks/useIssueFilters";
import FilterBar from "../../components/filters/FilterBar";

export default function IssueList({ workspaceId }) {
  const {
    allIssues,
    loading,
    error,
    updateIssue,
    deleteIssue,
  } = useWorkspaceIssues(workspaceId);

  const [sortBy, setSortBy] = useState("id");
  const [selectedId, setSelectedId] = useState(null);

  // ================= Filters Hook =================
  const { filters, setFilters, filteredIssues } = useIssueFilters(allIssues);

  // ================= Extract Epics =================
  const epics = useMemo(() => {
    return Array.from(
      new Map(
        (allIssues || [])
          .filter((i) => i.epic)
          .map((i) => [i.epic.id, i.epic])
      ).values()
    );
  }, [allIssues]);

  // ================= Sort =================
  const sortedIssues = useMemo(() => {
    return [...filteredIssues].sort((a, b) => {
      const valA = a[sortBy] || "";
      const valB = b[sortBy] || "";
      return valA.toString().localeCompare(valB.toString());
    });
  }, [filteredIssues, sortBy]);

  // ================= UI =================
  if (loading) return <p className="text-gray-500 p-4">Loading issues...</p>;
  if (error)
    return <p className="text-red-500 p-4">Failed to load issues</p>;

  return (
    <div className="bg-white rounded-lg shadow">

      {/* 🔍 Filter Bar */}
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        users={[]} // pass users if available
        epics={epics}
      />

      {/* 🔽 Sort Controls */}
      <div className="flex justify-end items-center p-4 border-b">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded px-2 py-1 text-sm"
        >
          <option value="id">Key</option>
          <option value="title">Summary</option>
          <option value="status">Status</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      {/* 📋 Table */}
      <div className="max-h-[500px] overflow-y-auto">
        <table className="w-full text-sm">

          {/* Header */}
          <thead className="sticky top-0 bg-gray-100 text-left">
            <tr>
              <th className="p-2">Key</th>
              <th className="p-2">Summary</th>
              <th className="p-2">Status</th>
              <th className="p-2">Assignee</th>
              <th className="p-2">Priority</th>
              <th className="p-2">Epic</th>
              <th className="p-2">Due Date</th>
              <th className="p-2"></th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {sortedIssues.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-500">
                  No issues found
                </td>
              </tr>
            ) : (
              sortedIssues.map((issue) => (
                <tr
                  key={issue.id}
                  onClick={() => setSelectedId(issue.id)}
                  className={`border-t cursor-pointer transition ${
                    selectedId === issue.id
                      ? "bg-blue-50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {/* Key */}
                  <td className="p-2 font-medium">{issue.issueKey}</td>

                  {/* Title */}
                  <td className="p-2">{issue.title}</td>

                  {/* Status */}
                  <td className="p-2">
                    <select
                      value={issue.status}
                      onChange={(e) =>
                        updateIssue(issue.id, { status: e.target.value })
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="border rounded px-1 py-0.5 text-xs"
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="IN_REVIEW">In Review</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>

                  {/* Assignee */}
                  <td className="p-2">
                    {issue.assignee ? issue.assignee.name : "-"}
                  </td>

                  {/* Priority */}
                  <td className="p-2">
                    <select
                      value={issue.priority || "LOW"}
                      onChange={(e) =>
                        updateIssue(issue.id, { priority: e.target.value })
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="border rounded px-1 py-0.5 text-xs"
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                    </select>
                  </td>

                  {/* Epic */}
                  <td className="p-2">
                    {issue.epic ? (
                      <span className="px-2 py-0.5 rounded text-xs bg-gray-200">
                        {issue.epic.name}
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>

                  {/* Due Date */}
                  <td className="p-2">{issue.dueDate || "-"}</td>

                  {/* Delete */}
                  <td className="p-2 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteIssue(issue.id);
                      }}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}