import React from "react";

export default function SubtaskList({ subtasks = [], onOpen }) {
  if (!subtasks.length) {
    return (
      <p className="text-xs text-gray-400">
        No subtasks
      </p>
    );
  }

  return (
    <div className="space-y-1">
      {subtasks.map((sub) => (
        <div
          key={sub.id}
          onClick={() => onOpen && onOpen(sub)}
          className="flex items-center justify-between p-2 border rounded cursor-pointer hover:bg-gray-50 transition"
        >
          {/* LEFT */}
          <div className="flex gap-2 items-center overflow-hidden">
            <span className="text-xs text-gray-500 shrink-0">
              {sub.issueKey}
            </span>

            <span className="text-sm truncate">
              {sub.title}
            </span>
          </div>

          {/* RIGHT */}
          <span className="text-xs px-2 py-0.5 bg-gray-200 rounded shrink-0">
            {sub.status}
          </span>
        </div>
      ))}
    </div>
  );
}