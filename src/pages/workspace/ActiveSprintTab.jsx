import { useCallback, useEffect, useState } from "react";
import { DndContext } from "@dnd-kit/core";

import SprintService from "../../services/SprintService";
import IssueService from "../../services/IssueService";

import IssueDetailsModal from "../../components/models/IssueDetailsModal";
import StageColumn from "../../components/board/StageColumn";
import WorkspaceHeader from "./WorkspaceHeader"

// Moved outside component — constant, no need to recreate on every render
const STAGES = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

export default function ActiveSprintTab({ workspaceId }) {

  const [sprint, setSprint] = useState(null);
  const [issues, setIssues] = useState([]);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!workspaceId) return;
    loadActiveSprint();
  }, [workspaceId]);

  // Wrapped in useCallback to satisfy exhaustive-deps and allow safe reuse
  const loadActiveSprint = useCallback(async () => {
    try {
      setLoading(true);

      const activeSprint = await SprintService.getActiveSprint(workspaceId);

      if (!activeSprint) {
        setSprint(null);
        setIssues([]);
        return;
      }

      setSprint(activeSprint);

      const sprintIssues = await IssueService.getIssuesBySprint(
        workspaceId,
        activeSprint.id
      );

      setIssues(sprintIssues);

    } catch (err) {
      console.error("Failed to load active sprint:", err);
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  // Handle Drag End — with optimistic update + rollback on failure
  const handleDragEnd = async (event) => {

    const { active, over } = event;

    if (!over) return;

    const issueId = active.id;
    const newStatus = over.id;

    const draggedIssue = issues.find(i => i.id === issueId);

    if (!draggedIssue) return;
    if (draggedIssue.status === newStatus) return;

    // Snapshot state for rollback
    const previousIssues = issues;

    // Optimistic update
    setIssues(prev =>
      prev.map(issue =>
        issue.id === issueId
          ? { ...issue, status: newStatus }
          : issue
      )
    );

    try {
      await IssueService.updateStatus(
        workspaceId,
        issueId,
        newStatus
      );
    } catch (err) {
      // Rollback to previous state if the API call fails
      setIssues(previousIssues);
      console.error("Failed to update issue status — changes reverted:", err);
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

  // Group issues by stage
  const issuesByStage = STAGES.reduce((acc, stage) => {
    acc[stage] = issues.filter(i => i.status === stage);
    return acc;
  }, {});
    //Complete a Sprint
  const handleCompleteSprint = async () => {

    
  
     if (!sprint) return;

  try {
    await SprintService.completeSprint(workspaceId, sprint.id);


    // reload state after completion
    await loadActiveSprint();

  } catch (err) {
    console.error("Failed to complete sprint:", err);
  }
};

  return (
    <div className="space-y-6">

      <div className="bg-white border rounded-lg p-4 shadow-sm flex items-center justify-between flex-wrap gap-2">

  {/* Left: Sprint Name & Dates */}
  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
    <h2 className="text-xl font-semibold">{sprint.name}</h2>
    <p className="text-sm text-gray-500">
      {new Date(sprint.startDate).toLocaleDateString()} → {new Date(sprint.endDate).toLocaleDateString()}
    </p>
  </div>

  {/* Right: Complete Sprint Button */}
  <button
    onClick={handleCompleteSprint}
    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition"
  >
    Complete Sprint
  </button>

</div>

      {/* Sprint Board */}
      <DndContext onDragEnd={handleDragEnd}>

        <div className="flex gap-4 overflow-x-auto">

          {STAGES.map(stage => (
            <StageColumn
              key={stage}
              stage={stage}
              issues={issuesByStage[stage]}
              onIssueClick={(issue) => setSelectedIssue(issue)}
            />
          ))}

        </div>

      </DndContext>

      {/* Issue Details Modal */}
      <IssueDetailsModal
        issue={selectedIssue}
        workspaceId={workspaceId}
        onClose={() => setSelectedIssue(null)}
        onUpdated={(updatedIssue) => {
          setIssues(prev =>
            prev.map(i =>
              i.id === updatedIssue.id ? updatedIssue : i
            )
          );
        }}
      />

    </div>
  );
}