import { useCallback, useEffect, useState } from "react";
import { DndContext } from "@dnd-kit/core";

import SprintService from "../../services/SprintService";
import IssueService from "../../services/IssueService";

import IssueDetailsModal from "../../components/models/IssueDetailsModal";
import StageColumn from "../../components/board/StageColumn";
import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";

const STAGES = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

export default function ActiveSprintTab({ workspaceId }) {
  const [sprint, setSprint] = useState(null);
  const [issues, setIssues] = useState([]);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const {allIssues, getIssuesBySprint,updateIssue,deleteIssue } =
    useWorkspaceIssues(workspaceId);
    const handleDeleteIssue = async (issueId) => {
  try {
    await deleteIssue(issueId);

    setIssues((prev) =>
      (prev || []).filter((i) => i && i.id !== issueId)
    );

    if (selectedIssue?.id === issueId) {
      setSelectedIssue(null);
    }
  } catch (err) {
    console.error("Delete failed:", err);
  }
};

  useEffect(() => {
    if (!workspaceId) return;
    loadActiveSprint();
  }, [workspaceId]);

  useEffect(() => {
    if (!sprint) return;

    //const sprintIssues = getIssuesBySprint(sprint.id);
    const sprintIssues = (allIssues || []).filter(
  (i) => i && i.sprintId === sprint.id
);
 

    // ✅ HARD SANITIZATION (fixes your crash)
    const safeIssues = (Array.isArray(sprintIssues) ? sprintIssues : [])
      .filter((i) => i && typeof i === "object" && i.id);

    setIssues(safeIssues);
  }, [sprint, allIssues]);

  useEffect(() => {
    if (!errorMessage) return;

    const timer = setTimeout(() => {
      setErrorMessage(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [errorMessage]);

  const loadActiveSprint = useCallback(async () => {
    try {
      setLoading(true);

      const activeSprint =
        await SprintService.getActiveSprint(workspaceId);

      if (!activeSprint) {
        setSprint(null);
        setIssues([]);
        return;
      }

      setSprint(activeSprint);
    } catch (err) {
      console.error("Failed to load active sprint:", err);
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over) return;

    const issueId = String(active.id);
    const newStatus = over.id;

    const draggedIssue = issues.find(
      (i) => i && i.id === issueId
    );

    if (!draggedIssue) return;
    if (draggedIssue.status === newStatus) return;

    const previousIssues = issues;

    // ✅ SAFE OPTIMISTIC UPDATE
    setIssues((prev) =>
      (prev || [])
        .filter((i) => i && i.id)
        .map((issue) =>
          issue.id === issueId
            ? { ...issue, status: newStatus }
            : issue
        )
    );

   

    try {
      await updateIssue(issueId, { status: newStatus });

      setErrorMessage(null);
    } catch (err) {
      setIssues(previousIssues);

      const message =
        err?.response?.data?.message ||
        "All subtasks must be DONE before completing this issue";

      setErrorMessage(message);

      console.error("Failed to update issue status:", err);
    }
  };

  const handleCompleteSprint = async () => {
    if (!sprint) return;

    try {
      await SprintService.completeSprint(
        workspaceId,
        sprint.id
      );

      await loadActiveSprint();
    } catch (err) {
      console.error("Failed to complete sprint:", err);
    }
  };

  if (loading) {
    return <p className="p-4">Loading active sprint...</p>;
  }

  if (!sprint) {
    return (
      <p className="p-4 text-gray-500">
        No active sprint found
      </p>
    );
  }

  // ✅ FINAL SAFE GROUPING (no crash possible)
  const safeIssues = (issues || []).filter(
    (i) => i && typeof i === "object" && i.id
  );

  const issuesByStage = STAGES.reduce((acc, stage) => {
    acc[stage] = safeIssues.filter(
      (i) => i.status === stage
    );
    return acc;
  }, {});

  return (
    <div className="space-y-6">

      {/* ERROR */}
      {errorMessage && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded border border-red-300">
          {errorMessage}
        </div>
      )}

      {/* HEADER */}
      <div className="bg-white border rounded-lg p-4 shadow-sm flex items-center justify-between flex-wrap gap-2">

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <h2 className="text-xl font-semibold">
            {sprint.name}
          </h2>
          <p className="text-sm text-gray-500">
            {new Date(sprint.startDate).toLocaleDateString()} →{" "}
            {new Date(sprint.endDate).toLocaleDateString()}
          </p>
        </div>

        <button
          onClick={handleCompleteSprint}
          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition"
        >
          Complete Sprint
        </button>
      </div>

      {/* BOARD */}
      <DndContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto">
          {STAGES.map((stage) => (
            <StageColumn
              key={stage}
              stage={stage}
              issues={issuesByStage[stage]}
              onIssueClick={(issue) => {
                if (!issue?.id) return;
                setSelectedIssue(issue);
              }}
            />
          ))}
        </div>
      </DndContext>

      {/* MODAL */}
      <IssueDetailsModal
        key={selectedIssue?.id}
        
        issue={selectedIssue || null}
        workspaceId={workspaceId}
        onClose={() => setSelectedIssue(null)}
        onUpdated={(updatedIssue) => {
          if (!updatedIssue?.id) return;
          setIssues((prev) =>
            (prev || [])
              .filter((i) => i && i.id)
              .map((i) =>
                i.id === updatedIssue.id
                  ? updatedIssue
                  : i
              )
          );
        }}
        onOpenIssue={(issue) => {
          if (!issue?.id) return;
          setSelectedIssue(issue);
        }}
        onDelete={handleDeleteIssue}
      />
    </div>
  );
}