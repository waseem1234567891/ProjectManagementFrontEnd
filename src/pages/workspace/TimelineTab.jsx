import { useState, useMemo } from "react";
import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";
import useWorkspaceMembers from "../../hooks/useWorkspaceMembers";

import useIssueFilters from "../../hooks/useIssueFilters";
import FilterBar from "../../components/filters/FilterBar";

// 🎨 Status colors
const STATUS_COLOR = {
  TODO: "bg-yellow-400",
  IN_PROGRESS: "bg-blue-400",
  IN_REVIEW: "bg-purple-400",
  DONE: "bg-green-500",
};

export default function TimelineTab({ workspaceId }) {
  const { allIssues, loading, error } = useWorkspaceIssues(workspaceId);
  const {members}=useWorkspaceMembers(workspaceId)

  // ================= Filters =================
  const { filters, setFilters, filteredIssues } = useIssueFilters(allIssues);

  // ================= Extract filter options =================
  const epics = useMemo(() => {
  return Array.from(
    new Map(
      (allIssues || [])
        .filter((i) => i.epic)
        .map((i) => [i.epic.id, i.epic])
    ).values()
  );
}, [allIssues]);

  const types = useMemo(() => {
    return Array.from(new Set(allIssues.map((i) => i.type)));
  }, [allIssues]);

  const statuses = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

  const assignees = useMemo(() => {
    const set = new Set();
    allIssues.forEach((i) => i.assignee?.name && set.add(i.assignee.name));
    return Array.from(set);
  }, [allIssues]);

  
  

  // ================= Timeline Range =================
  const { startDate, endDate } = useMemo(() => {
    if (filteredIssues.length === 0) return {};

    const dates = filteredIssues.flatMap((i) => [
      new Date(i.createdAt),
      new Date(i.dueDate || i.createdAt),
    ]);

    return {
      startDate: new Date(Math.min(...dates)),
      endDate: new Date(Math.max(...dates)),
    };
  }, [filteredIssues]);

  // ================= Generate Months =================
  const months = useMemo(() => {
    if (!startDate || !endDate) return [];

    const result = [];
    const d = new Date(startDate.getFullYear(), startDate.getMonth(), 1);

    while (d <= endDate) {
      result.push(new Date(d));
      d.setMonth(d.getMonth() + 1);
    }

    return result;
  }, [startDate, endDate]);

  // ================= Bar Position =================
  const getBarStyle = (issue) => {
    if (!startDate || !endDate) return {};

    const start = new Date(issue.createdAt);
    const end = new Date(issue.dueDate || issue.createdAt);

    const total = endDate - startDate;

    const left = ((start - startDate) / total) * 100;
    const width = ((end - start) / total) * 100;

    return {
      left: `${left}%`,
      width: `${Math.max(width, 2)}%`, // minimum width
    };
  };

  // ================= UI =================
  if (loading)
    return <p className="p-4 text-gray-500">Loading timeline...</p>;

  if (error)
    return <p className="p-4 text-red-500">Failed to load timeline</p>;

  return (
    <div className="bg-white rounded-lg shadow p-4">

      {/* ================= Filters ================= */}
      <FilterBar
       filters={filters}
       setFilters={setFilters}
       users={members}
       epics={epics}
      />

      {/* ================= Timeline ================= */}
      <div className="overflow-x-auto">

        {/* Months Header */}
        <div className="flex border-b bg-gray-100">
          <div className="w-64 p-2 font-semibold border-r">
            Issue
          </div>

          <div className="flex-1 flex">
            {months.map((m) => (
              <div
                key={m.toISOString()}
                className="min-w-[120px] border-r text-xs text-center p-1"
              >
                {m.toLocaleString("default", {
                  month: "short",
                  year: "numeric",
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Rows */}
        <div>
          {filteredIssues.map((issue) => (
            <div key={issue.id} className="flex border-b h-10">

              {/* Issue label */}
              <div className="w-64 p-2 border-r text-sm truncate">
                {issue.issueKey} - {issue.title}
              </div>

              {/* Timeline */}
              <div className="flex-1 relative">

                {/* Background grid */}
                <div className="absolute inset-0 flex">
                  {months.map((m) => (
                    <div
                      key={m}
                      className="min-w-[120px] border-r"
                    ></div>
                  ))}
                </div>

                {/* Issue bar */}
                <div
                  className={`absolute top-2 h-5 rounded text-white text-xs flex items-center px-2 ${
                    STATUS_COLOR[issue.status] || "bg-gray-400"
                  }`}
                  style={getBarStyle(issue)}
                  title={`${issue.title} (${issue.status})`}
                >
                  {issue.issueKey}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}