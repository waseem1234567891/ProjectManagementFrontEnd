import { useEffect, useState } from "react";
import SprintService from "../../services/SprintService";
import IssueService from "../../services/IssueService";
import { useAuth } from "../../context/AuthContext";
import UserAvatar from "../ui/UserAvatar";
import { useRefreshContext } from "../../context/RefreshContext";
import {
  ISSUE_TYPE_ICON,
  ISSUE_PRIORITY_COLOR,
} from "../constants/issueMeta";

export default function BacklogIssueCard({
  issue,
  workspaceId,
  onClick,
  onMoved,
}) {
  const { token } = useAuth();
  const [sprints, setSprints] = useState([]);
  const { triggerIssueRefresh, triggerSprintRefresh } =
    useRefreshContext();

  useEffect(() => {
    loadSprints();
  }, []);

  const loadSprints = async () => {
    try {
      const data = await SprintService.getSprints(workspaceId);
      setSprints(data);
    } catch (err) {
      console.error("Failed to load sprints", err);
    }
  };

  const handleMove = async (sprintId) => {
    if (!sprintId) return;

    try {
      await IssueService.moveIssue(
        workspaceId,
        issue.id,
        sprintId
      );

      if (onMoved) onMoved(issue, sprintId);

      triggerIssueRefresh();
      triggerSprintRefresh();
    } catch (err) {
      console.error("Failed to move issue", err);
    }
  };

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
            <span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded-full whitespace-nowrap font-medium">
              {issue.epic.name}
            </span>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 ml-2 shrink-0">
        {/* Move to Sprint */}
        <select
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => handleMove(e.target.value)}
          className="text-xs border rounded px-2 py-1"
        >
          <option value="">Move to Sprint</option>
          {sprints.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        {/* Assignee */}
        <div className="w-6 h-6 flex items-center justify-center">
          <UserAvatar
            user={issue.assignee}
            size={24}
            showName={false}
          />
        </div>

        {/* Priority */}
        <span
          className={`text-xs font-semibold ${
            ISSUE_PRIORITY_COLOR[issue.priority]
          }`}
        >
          {issue.priority}
        </span>
      </div>
    </div>
  );
}