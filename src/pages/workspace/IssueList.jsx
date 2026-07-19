import { useState, useMemo } from "react";
import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";
import useIssueFilters from "../../hooks/useIssueFilters";
import FilterBar from "../../components/filters/FilterBar";

export default function IssueList({ workspaceId }) {
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [sortBy, setSortBy] = useState("createdAt");
  const [selectedId, setSelectedId] = useState(null);

  const {
    allIssues,
    totalPages,
    totalElements,
    loading,
    error,
    updateIssue,
    deleteIssue,
  } = useWorkspaceIssues(workspaceId, page, size, sortBy);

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

  // With backend pagination, sorting is handled by API.
  // Filters still apply to the current loaded page.
  const visibleIssues = filteredIssues;

  // ================= UI =================
  if (loading) return <p className="text-gray-500 p-4">Loading issues...</p>;
  if (error) return <p className="text-red-500 p-4">Failed to load issues</p>;

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        users={[]}
        epics={epics}
      />

      {/* Sort Controls */}
      <div className="flex justify-between items-center p-4 border-b">
        <div className="text-sm text-gray-600">
          Showing {visibleIssues.length} of {totalElements} issues
        </div>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(0);
          }}
          className="border rounded px-2 py-1 text-sm"
        >
          <option value="createdAt">Created At</option>
          <option value="issueKey">Key</option>
          <option value="title">Summary</option>
          <option value="status">Status</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      {/* Table */}
      <div className="max-h-[500px] overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-gray-100 text-left">
            <tr>
              <th className="p-2">Key</th>
              <th className="p-2">Summary</th>
              <th className="p-2">Status</th>
              <th className="p-2">Assignee</th>
              <th className="p-2">Reporter</th>
              <th className="p-2">Priority</th>
              <th className="p-2">Epic</th>
              <th className="p-2">Due Date</th>
              <th className="p-2"></th>
            </tr>
          </thead>

          <tbody>
            {visibleIssues.length === 0 ? (
              <tr>
                <td colSpan="9" className="p-4 text-center text-gray-500">
                  No issues found
                </td>
              </tr>
            ) : (
              visibleIssues.map((issue) => (
                <tr
                  key={issue.id}
                  onClick={() => setSelectedId(issue.id)}
                  className={`border-t cursor-pointer transition ${
                    selectedId === issue.id
                      ? "bg-blue-50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <td className="p-2 font-medium">
                    {issue.issueKey}
                  </td>

                  <td className="p-2">
                    {issue.title}
                  </td>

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

                  <td className="p-2">
                    {issue.assignee ? issue.assignee.name : "-"}
                  </td>

                  <td className="p-2">
                    {issue.reporter ? issue.reporter.name : "-"}
                  </td>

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

                  <td className="p-2">
                    {issue.epic ? (
                      <span className="px-2 py-0.5 rounded text-xs bg-gray-200">
                        {issue.epic.name}
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td className="p-2">
                    {issue.dueDate || "-"}
                  </td>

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

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t text-sm">
        <div className="text-gray-600">
          Page {page + 1} of {totalPages || 1}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-gray-600">Rows:</span>

          <select
            value={size}
            onChange={(e) => {
              setSize(Number(e.target.value));
              setPage(0);
            }}
            className="border rounded px-2 py-1"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>

          <button
            disabled={page === 0}
            onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
            className="border rounded px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>

          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="border rounded px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}