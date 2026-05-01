import { useDraggable } from "@dnd-kit/core";
import UserAvatar from "../ui/UserAvatar";
import {
  ISSUE_TYPE_ICON,
  ISSUE_PRIORITY_COLOR,
} from "../constants/issueMeta";

export default function SprintBoardIssueCard({ issue, onClick }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: issue.id,
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white rounded-md border p-2 shadow-sm hover:shadow-md transition group"
    >
      {/* Drag handle */}
      <div
        {...listeners}
        {...attributes}
        className="cursor-grab text-gray-400 text-xs mb-1"
      >
        ⠿
      </div>

      {/* Content */}
      <div
        onClick={() => onClick?.({ id: issue.id })} // 🔥 FIXED
        className="space-y-1 cursor-pointer"
      >
        {/* Title */}
        <p className="text-sm font-medium text-gray-800 line-clamp-2">
          {issue.title}
        </p>

        {/* Key */}
        <p className="text-xs text-gray-500">
          {issue.issueKey}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-2">
          {/* Left */}
          <div className="flex items-center gap-2 text-xs">
            <span>
              {ISSUE_TYPE_ICON[issue.type] || "📄"}
            </span>

            <span
              className={
                ISSUE_PRIORITY_COLOR[issue.priority]
              }
            >
              {issue.priority}
            </span>
          </div>

          {/* Right */}
          <UserAvatar
            user={issue.assignee}
            size={22}
            showName={false}
          />
        </div>
      </div>
    </div>
  );
}