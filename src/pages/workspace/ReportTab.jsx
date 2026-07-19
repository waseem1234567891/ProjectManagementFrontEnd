import { useEffect, useState } from "react";
import WorkspaceService from "../../services/WorkspaceService";

import {
  PieChart, Pie, Cell,
  BarChart, Bar,
  XAxis, YAxis,
  Tooltip, ResponsiveContainer,
  Legend
} from "recharts";

export default function ReportTab({ workspaceId }) {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReport();
  }, [workspaceId]);

  async function loadReport() {
    try {
      setLoading(true);

      const res =
        await WorkspaceService.getWorkspaceReport(workspaceId);

      setData(res);

    } catch (err) {
      console.error("Failed to load report:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p>Loading report...</p>;
  if (!data) return <p>Failed to load report</p>;

  // ================= COLOR MAPPING =================
  const TYPE_COLORS = {
    BUG: "#ef4444",
    TASK: "#3b82f6",
    STORY: "#22c55e",
    EPIC: "#a855f7",
  };

  const STATUS_COLORS = {
    TODO: "#f59e0b",
    IN_PROGRESS: "#3b82f6",
    IN_REVIEW: "#a855f7",
    DONE: "#22c55e",
  };

  return (
    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <h2 className="text-2xl font-bold">
        Workspace Report
      </h2>

      {/* ================= SUMMARY ================= */}
      <div className="grid grid-cols-4 gap-4">

        <Card title="Total Issues" value={data.summary.totalIssues} />
        <Card title="Completed" value={data.summary.completed} />
        <Card title="In Progress" value={data.summary.inProgress} />
        <Card
          title="Completion Rate"
          value={`${data.summary.completionRate.toFixed(1)}%`}
        />

      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-2 gap-6">

        {/* ================= STATUS PIE ================= */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">
            Status Distribution
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              <Pie
                data={data.statusDistribution}
                dataKey="count"
                nameKey="status"
                outerRadius={100}
                label={({ status, percent }) =>
                  `${status} ${(percent * 100).toFixed(0)}%`
                }
              >
                {data.statusDistribution.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={STATUS_COLORS[entry.status] || "#999"}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />

            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ================= MEMBER BAR ================= */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">
            Team Performance
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.memberPerformance}>
              <XAxis dataKey="memberName" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completedTasks" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ================= ISSUE TYPE PIE ================= */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-3">
          Issue Type Distribution
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>

            <Pie
              data={data.issueTypeDistribution}
              dataKey="count"
              nameKey="type"
              outerRadius={110}
              label={({ type, percent }) =>
                `${type} ${(percent * 100).toFixed(0)}%`
              }
            >
              {data.issueTypeDistribution.map((entry, i) => (
                <Cell
                  key={i}
                  fill={TYPE_COLORS[entry.type] || "#999"}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>
        </ResponsiveContainer>

        {/* ================= LEGEND UI ================= */}
        <div className="flex gap-4 mt-3 flex-wrap">

          {data.issueTypeDistribution.map(item => (
            <div
              key={item.type}
              className="flex items-center gap-2"
            >
              <div
                className="w-3 h-3 rounded"
                style={{
                  background: TYPE_COLORS[item.type] || "#999"
                }}
              />
              <span className="text-sm">
                {item.type} ({item.count})
              </span>
            </div>
          ))}

        </div>

      </div>

      {/* ================= MEMBER TABLE ================= */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-3">
          Member Details
        </h3>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Member</th>
              <th>Completed Tasks</th>
            </tr>
          </thead>

          <tbody>
            {data.memberPerformance.map((m) => (
              <tr key={m.memberId} className="border-b">
                <td className="py-2">{m.memberName}</td>
                <td>{m.completedTasks}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

/* ================= CARD ================= */
function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}