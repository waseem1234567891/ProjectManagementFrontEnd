import { useState } from "react";
import IssueDetailsModal from "./IssueDetailsModal";
import UserAvatar from "../ui/UserAvatar";

export default function EpicDetailsModal({
  epic,
  issues,
  isOpen,
  onClose,
  workspaceId,
}) {
  const [selectedIssue, setSelectedIssue] = useState(null);

  if (!isOpen || !epic) return null;

  const typeIcon = {
    TASK: "📘",
    BUG: "🐞",
    STORY: "🟪",
    FEATURE: "✨",
  };

  const typeStyle = {
    TASK: "bg-blue-100 text-blue-700",
    BUG: "bg-red-100 text-red-700",
    STORY: "bg-purple-100 text-purple-700",
    FEATURE: "bg-yellow-100 text-yellow-700",
  };

  const statusStyle = {
    TODO: "bg-gray-200 text-gray-700",
    IN_PROGRESS: "bg-blue-100 text-blue-700",
    DONE: "bg-green-100 text-green-700",
    BLOCKED: "bg-red-100 text-red-700",
  };

  const priorityColor = {
    LOW: "text-green-600",
    MEDIUM: "text-yellow-600",
    HIGH: "text-red-600",
  };

  const formatStatus = (status) =>
    status
      ?.replace("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      {/* MAIN MODAL */}
      <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
        <div className="bg-white w-[700px] max-h-[85vh] flex flex-col rounded-lg">

          {/* HEADER */}
          <div className="flex justify-between items-center p-4 border-b">
            <div>
              <h2 className="text-xl font-semibold">{epic.name}</h2>
              <p className="text-xs text-gray-500">ID: {epic.id}</p>
            </div>

            <button
              onClick={onClose}
              className="text-gray-500 hover:text-black"
            >
              ✖
            </button>
          </div>

          {/* BODY */}
          <div className="p-4 overflow-y-auto flex-1 space-y-4">

            {/* DESCRIPTION */}
            <div className="text-sm text-gray-600">
              <p>
                <strong>Description:</strong>{" "}
                {epic.description || "No description"}
              </p>
            </div>

            {/* COLOR TAG */}
            <div
              className="px-2 py-1 text-white inline-block rounded text-xs"
              style={{ backgroundColor: epic.color || "#6b7280" }}
            >
              Epic
            </div>

            {/* ISSUES */}
            <div className="border rounded-lg overflow-hidden">
              <div className="px-3 py-2 bg-gray-50 border-b text-sm font-semibold">
                Issues ({issues.length})
              </div>

              {issues.length === 0 ? (
                <div className="p-3 text-gray-500 text-sm">
                  No issues in this epic
                </div>
              ) : (
                issues.map((issue) => (
                  <div
                    key={issue.id}
                    onClick={() => setSelectedIssue(issue)}
                    className="flex items-center px-3 py-2 border-b hover:bg-gray-50 cursor-pointer transition"
                  >
                    {/* LEFT */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">

                      {/* Type badge */}
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap flex items-center gap-1 ${
                          typeStyle[issue.type] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <span>{typeIcon[issue.type] || "📄"}</span>
                        <span>{issue.type}</span>
                      </span>

                      {/* Issue key */}
                      <span className="text-xs text-gray-500 font-medium shrink-0">
                        {issue.issueKey}
                      </span>

                      {/* Title + Epic */}
                      <span className="text-sm text-gray-800 truncate hover:underline">
                        {issue.title}
                      </span>

                      {issue.epic && (
                        <span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded-full whitespace-nowrap font-medium">
                          {issue.epic.name}
                        </span>
                      )}
                    </div>

                    {/* RIGHT */}
                    <div className="flex items-center gap-2 ml-2 shrink-0">

                      {/* Status */}
                      <span
                        className={`text-xs px-2 rounded-full h-6 flex items-center whitespace-nowrap ${
                          statusStyle[issue.status] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {formatStatus(issue.status)}
                      </span>

                      {/* Priority */}
                      <span
                        className={`text-xs font-semibold h-6 flex items-center whitespace-nowrap ${
                          priorityColor[issue.priority]
                        }`}
                      >
                        {issue.priority}
                      </span>

                      {/* Assignee */}
                      <div className="w-6 h-6 flex items-center justify-center">
                        <UserAvatar user={issue.assignee} size={24} showName={false} />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 ISSUE DETAILS MODAL */}
      <IssueDetailsModal
        issue={selectedIssue}
        workspaceId={workspaceId}
        onClose={() => setSelectedIssue(null)}
        onUpdated={() => setSelectedIssue(null)}
      />
    </>
  );
}