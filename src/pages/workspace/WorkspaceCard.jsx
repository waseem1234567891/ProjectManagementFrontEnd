import React from "react";

export default function WorkspaceCard({ workspace }) {
  if (!workspace) return null;

  // Type colors
  const typeColors = {
    TEAM_MANAGED: "bg-green-100 text-green-800",
    COMPANY_MANAGED: "bg-blue-100 text-blue-800",
    KANBAN: "bg-purple-100 text-purple-800",
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold">{workspace.name}</h3>

        {workspace.type && (
          <span
            className={`text-xs font-medium px-2 py-1 rounded ${typeColors[workspace.type] || "bg-gray-100 text-gray-800"}`}
          >
            {workspace.type.replace("_", " ")}
          </span>
        )}
      </div>

      {workspace.description && (
        <p className="text-sm text-gray-500 mt-2">
          {workspace.description}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
        <span>Created: {new Date(workspace.createdAt).toLocaleDateString()}</span>
        {/* Placeholder for members count */}
        {workspace.membersCount !== undefined && (
          <span>{workspace.membersCount} members</span>
        )}
      </div>
    </div>
  );
}
