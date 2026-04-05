import { useState, useMemo } from "react";
import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";

// 🎨 Status colors
const STATUS_COLOR = {
  TODO: "bg-yellow-400",
  IN_PROGRESS: "bg-blue-400",
  IN_REVIEW: "bg-purple-400",
  DONE: "bg-green-500",
};

export default function TimelineTab({ workspaceId }) {
  const { issues, loading, error } = useWorkspaceIssues(workspaceId);

  // ================= Filters =================
  const [filterEpic, setFilterEpic] = useState("ALL");
  const [filterType, setFilterType] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [filterAssignee, setFilterAssignee] = useState("ALL");

  // ================= Extract filter options =================
  const epics = useMemo(() => {
    const set = new Set();
    issues.forEach((i) => i.epic?.name && set.add(i.epic.name));
    return Array.from(set);
  }, [issues]);

  const types = useMemo(() => {
    return Array.from(new Set(issues.map((i) => i.type)));
  }, [issues]);

  const statuses = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

  const assignees = useMemo(() => {
    const set = new Set();
    issues.forEach((i) => i.assignee?.name && set.add(i.assignee.name));
    return Array.from(set);
  }, [issues]);

  // ================= Apply Filters =================
  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchEpic =
        filterEpic === "ALL" || issue.epic?.name === filterEpic;

      const matchType =
        filterType === "ALL" || issue.type === filterType;

      const matchStatus =
        filterStatus === "ALL" || issue.status === filterStatus;

      const matchAssignee =
        filterAssignee === "ALL" ||
        issue.assignee?.name === filterAssignee;

      return matchEpic && matchType && matchStatus && matchAssignee;
    });
  }, [issues, filterEpic, filterType, filterStatus, filterAssignee]);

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
      <div className="flex flex-wrap gap-2 mb-4">

        <select
          value={filterEpic}
          onChange={(e) => setFilterEpic(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="ALL">All Epics</option>
          {epics.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="ALL">All Types</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="ALL">All Status</option>
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          value={filterAssignee}
          onChange={(e) => setFilterAssignee(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="ALL">All Assignees</option>
          {assignees.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>

      </div>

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