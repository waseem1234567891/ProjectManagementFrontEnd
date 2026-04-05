import IssueService from "../../services/IssueService";
export default function IssueCard({
  issue,
  onClick,
  sprints,
  workspaceId,
  onMoved
}) {

  const handleAddToSprint = async (e) => {
    const sprintId = e.target.value;

    if (!sprintId) return;

    await IssueService.moveIssue(
      workspaceId,
      issue.id,
      sprintId
    );

    onMoved(issue.id);
  };

  return (
    <div
      onClick={() => onClick(issue)}
      className="flex items-center justify-between border-b px-3 py-2 hover:bg-gray-100"
    >
      <div className="flex items-center gap-2">

        {/* Issue Type */}
        <span className="text-xs font-bold text-gray-500">
          {issue.type}
        </span>

        {/* Issue Key */}
        <span className="text-xs text-gray-400">
          {issue.key}
        </span>

        {/* Title */}
        <span className="text-sm font-medium">
          {issue.title}
        </span>

      </div>

      {/* Sprint selector */}
      <select
        onChange={handleAddToSprint}
        className="text-xs border rounded px-2 py-1"
      >
        <option value="">Add to sprint</option>

        {sprints.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}

      </select>

    </div>
  );
}