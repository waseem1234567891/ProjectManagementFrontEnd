import UserAvatar from "../ui/UserAvatar";
import {
  ISSUE_TYPE_ICON,
  ISSUE_PRIORITY_COLOR,
  ISSUE_STATUS_STYLE,
} from "../constants/issueMeta";

export default function SprintIssueCard({ issue, onClick }) {

  const formatStatus = (status) =>
    status
      ?.replace("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div
      className="flex items-center px-3 py-2 border-b hover:bg-gray-50 cursor-pointer transition"
      onClick={() => onClick?.({ id: issue.id })} // 🔥 FIXED
    >
      {/* LEFT SIDE */}
      <div className="flex items-center gap-2 flex-1 min-w-0">

        {/* Type icon */}
        <span className="w-5 text-center shrink-0">
          {ISSUE_TYPE_ICON[issue.type] || "📄"}
        </span>

        {/* Issue key */}
        <span className="text-xs text-gray-500 font-medium shrink-0">
          {issue.issueKey}
        </span>

        {/* Title + Epic */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm text-gray-800 truncate hover:underline">
            {issue.title}
          </span>

          {issue.epic && (
            <span
              className="px-2 py-0.5 text-xs text-white rounded-full whitespace-nowrap font-medium"
              style={{ backgroundColor: issue.epic.colour || "#6b7280" }}
            >
              {issue.epic.name}
            </span>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 ml-2 shrink-0">

        {/* Status */}
        <span
          className={`text-xs px-2 rounded-full h-6 flex items-center whitespace-nowrap ${
            ISSUE_STATUS_STYLE[issue.status] || "bg-gray-100 text-gray-600"
          }`}
        >
          {formatStatus(issue.status)}
        </span>

        {/* Priority */}
        <span
          className={`text-xs font-semibold h-6 flex items-center whitespace-nowrap ${
            ISSUE_PRIORITY_COLOR[issue.priority]
          }`}
        >
          {issue.priority}
        </span>

        {/* Assignee */}
        <div className="w-6 h-6 flex items-center justify-center">
          <UserAvatar
            user={issue.assignee}
            size={24}
            showName={false}
          />
        </div>
      </div>
    </div>
  );
}