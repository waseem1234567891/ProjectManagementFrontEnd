import React from "react";

export default function ActivityFeed({ activities }) {

  // ✅ Format time (no more ESLint error)
  const formatTime = (date) => {
    const now = new Date();
    const past = new Date(date);

    const diff = Math.floor((now - past) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;

    return past.toLocaleDateString();
  };

  // ✅ Icon mapping
  const getIcon = (type) => {
    switch (type) {
      case "ISSUE_MOVED":
        return "🔄";
      case "ISSUE_CREATED":
        return "🆕";
      case "SPRINT_COMPLETED":
        return "✅";
      default:
        return "📌";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>

      <div className="space-y-4">

        {activities.length === 0 && (
          <p className="text-gray-500 text-sm">
            No recent activity
          </p>
        )}

        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div className="flex items-center gap-2">
              <span>{getIcon(activity.type)}</span>
              <p className="text-sm text-gray-700">
                {activity.message}
              </p>
            </div>

            <span className="text-xs text-gray-400">
              {formatTime(activity.createdAt)}
            </span>
          </div>
        ))}

      </div>
      
    </div>
  );
}