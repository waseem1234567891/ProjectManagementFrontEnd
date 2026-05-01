import IssueService from "../../services/IssueService";
import { useRefreshContext } from "../../context/RefreshContext";

export default function DeleteIssueButton({
  workspaceId,
  issueId,
  onDeleted,
  onClose,
  className = "",
}) {
  const { triggerIssueRefresh } = useRefreshContext();

  const handleDelete = async (e) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this issue? This cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      await IssueService.deleteIssue(workspaceId, issueId);

      triggerIssueRefresh();
      onDeleted?.();
      onClose?.();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete issue");
    }
  };

  return (
    <button
      onClick={handleDelete}
      className={`text-red-600 hover:bg-gray-100 px-3 py-2 w-full text-left ${className}`}
    >
      🗑 Delete Issue
    </button>
  );
}