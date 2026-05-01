import { useDroppable } from "@dnd-kit/core";
import SprintBoardIssueCard from "../cards/SprintBoardIssueCard";

export default function StageColumn({
  stage,
  issues,
  onIssueClick,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: stage,
  });

  // ✅ HARD SAFETY FILTER (prevents ALL crashes)
  const safeIssues = (issues || []).filter(
    (i) => i && typeof i === "object" && i.id
  );

  return (
    <div
      ref={setNodeRef}
      className={`w-72 bg-gray-100 rounded-lg p-3 min-h-[300px] 
      ${isOver ? "bg-blue-100" : ""}`}
    >
      {/* Column Title */}
      <h3 className="font-semibold mb-3">
        {stage}
      </h3>

      {/* Issues */}
      <div className="space-y-2">
        {safeIssues.length === 0 && (
          <p className="text-xs text-gray-500">
            No issues
          </p>
        )}

        {safeIssues.map((issue) => (
          <SprintBoardIssueCard
            key={issue.id}
            issue={issue}
            onClick={(i) => {
              if (!i?.id) return; // extra guard
              onIssueClick?.(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}