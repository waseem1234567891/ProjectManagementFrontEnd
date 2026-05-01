import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRefreshContext } from "../../context/RefreshContext";

import SprintService from "../../services/SprintService";
import EpicService from "../../services/EpicService";

import EpicSidebar from "../../components/sidebar/EpicSidebar";
import CreateIssueModal from "../../components/models/CreateIssueModal";
import CreateSprintModal from "../../components/models/CreateSprintModal";
import EditSprintModal from "../../components/models/EditSprintModal";
import CreateEpicModal from "../../components/models/CreateEpicModal";
import IssueDetailsModal from "../../components/models/IssueDetailsModal";
import EpicDetailsModal from "../../components/models/EpicDetailsModal";

import SprintCard from "../../components/cards/SprintCard";
import SprintIssueCard from "../../components/cards/SprintIssueCard";
import BacklogIssueCard from "../../components/cards/BacklogIssueCard";

import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";

export default function BacklogTab({ workspaceId, onSprintStarted }) {
  const { token } = useAuth();
  const { issueFlag, sprintFlag, triggerIssueRefresh } = useRefreshContext();

  const [sprints, setSprints] = useState([]);
  const [epics, setEpics] = useState([]);
  const [selectedSprint, setSelectedSprint] = useState(null);
  const [selectedEpicSidebar, setSelectedEpicSidebar] = useState("");
  const [selectedEpicDetails, setSelectedEpicDetails] = useState(null);
  const [collapsedEpics, setCollapsedEpics] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isCreateIssueOpen, setIsCreateIssueOpen] = useState(false);
  const [isCreateSprintOpen, setIsCreateSprintOpen] = useState(false);
  const [isCreateEpicOpen, setIsCreateEpicOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // ✅ FIXED: store ONLY id
  const [selectedIssue, setSelectedIssue] = useState(null);

  const { fetchIssues, getIssuesBySprint, getBacklogIssues
    ,deleteIssue} =
    useWorkspaceIssues(workspaceId);

  // ================= LOAD DATA =================
  const loadData = useCallback(async () => {
    try {
      const [sprintList, epicsList] = await Promise.all([
        SprintService.getSprints(workspaceId),
        EpicService.getEpics(workspaceId),
      ]);
      setSprints(sprintList);
      setEpics(epicsList);
    } catch (err) {
      console.error("Failed to load backlog data:", err);
    }
  }, [workspaceId]);

  useEffect(() => {
    if (!workspaceId || !token) return;
    loadData();
    fetchIssues();
  }, [workspaceId, token, issueFlag, sprintFlag, loadData, fetchIssues]);

  // ================= EPIC =================
  const toggleEpic = (epicId) => {
    setCollapsedEpics((prev) => ({
      ...prev,
      [epicId]: !prev[epicId],
    }));
  };

  // ================= SPRINT =================
  const activeSprint = sprints.find((s) => s.status === "active");
  const sprintIssuesData = activeSprint
    ? getIssuesBySprint(activeSprint.id)
    : [];

  const backlogIssuesData = getBacklogIssues();

  const filteredBacklogIssues = backlogIssuesData.filter((issue) => {
    if (selectedEpicSidebar === "no-epic") return !issue.epic;
    if (selectedEpicSidebar) return issue.epic?.id === selectedEpicSidebar;
    return true;
  });

  const groupedIssues = filteredBacklogIssues.reduce((acc, issue) => {
    const key = issue.epic?.id || "no-epic";
    if (!acc[key]) acc[key] = { epic: issue.epic || null, issues: [] };
    acc[key].issues.push(issue);
    return acc;
  }, {});

  // ================= SPRINT ACTIONS =================
  const handleStartSprint = async (sprintId) => {
    if (activeSprint) {
      alert("There is already an active sprint.");
      return;
    }
    try {
      const updated = await SprintService.startSprint(
        workspaceId,
        sprintId
      );
      setSprints((prev) =>
        prev.map((s) => (s.id === sprintId ? updated : s))
      );
      if (onSprintStarted) onSprintStarted();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditSprint = (sprint) => {
    setSelectedSprint(sprint);
    setIsEditModalOpen(true);
  };

  const handleDeleteSprint = async (id) => {
    if (!window.confirm("Delete sprint?")) return;
    await SprintService.deleteSprint(workspaceId, id);
    setSprints((prev) => prev.filter((s) => s.id !== id));
  };

   const handleDeleteIssue = async (issueId) => {
  try {
    await deleteIssue(issueId);

    // just close modal if needed
    if (selectedIssue?.id === issueId) {
      setSelectedIssue(null);
    }

    // optional but safe refresh
    fetchIssues();
  } catch (err) {
    console.error("Delete failed:", err);
  }
};

  return (
    <div className="p-6">
      <div className="flex gap-4">

        {/* SIDEBAR */}
        {isSidebarOpen && (
          <EpicSidebar
            epics={epics}
            selectedEpic={selectedEpicSidebar}
            onSelectEpic={setSelectedEpicSidebar}
            onViewEpic={setSelectedEpicDetails}
          />
        )}

        {/* MAIN */}
        <div className="flex-1">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSidebarOpen((p) => !p)}
                className="border px-2 py-1 rounded"
              >
                {isSidebarOpen ? "Hide Epics" : "Show Epics"}
              </button>
              <h2 className="text-2xl font-semibold">Backlog</h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsCreateSprintOpen(true)}
                className="bg-green-600 text-white px-2 py-1 rounded"
              >
                + Sprint
              </button>
              <button
                onClick={() => setIsCreateIssueOpen(true)}
                className="bg-blue-600 text-white px-2 py-1 rounded"
              >
                + Issue
              </button>
              <button
                onClick={() => setIsCreateEpicOpen(true)}
                className="bg-purple-600 text-white px-2 py-1 rounded"
              >
                + Epic
              </button>
            </div>
          </div>

          {/* SPRINTS */}
          {sprints.map((sprint) => (
            <div key={sprint.id} className="mb-6 border rounded-lg bg-white">
              <SprintCard
                sprint={sprint}
                onStart={handleStartSprint}
                onEdit={handleEditSprint}
                onDelete={handleDeleteSprint}
                disableStart={
                  !!activeSprint && activeSprint.id !== sprint.id
                }
              />

              <div className="p-3">
                {(getIssuesBySprint(sprint.id) || []).map((issue) => (
                  <SprintIssueCard
                    key={issue.id}
                    issue={issue}
                    onClick={(issue) =>
                      setSelectedIssue({ id: issue.id }) // ✅ FIXED
                    }
                  />
                ))}
              </div>
            </div>
          ))}

          {/* BACKLOG */}
          <div className="bg-white border rounded-lg p-4">
            {Object.entries(groupedIssues).map(([epicId, group]) => {
              const isCollapsed = collapsedEpics[epicId];

              return (
                <div key={epicId} className="mb-3">
                  <div
                    onClick={() => toggleEpic(epicId)}
                    className="px-3 py-2 text-white rounded cursor-pointer flex justify-between"
                    style={{
                      backgroundColor: group.epic?.color || "#888",
                    }}
                  >
                    {group.epic ? group.epic.name : "No Epic"}
                    <span>{isCollapsed ? "▶" : "▼"}</span>
                  </div>

                  {!isCollapsed &&
                    group.issues.map((issue) => (
                      <BacklogIssueCard
                        key={issue.id}
                        issue={issue}
                        workspaceId={workspaceId}
                        onClick={(issue) =>
                          setSelectedIssue({ id: issue.id }) // ✅ FIXED
                        }
                      />
                    ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODALS */}
      <CreateIssueModal
        isOpen={isCreateIssueOpen}
        onClose={() => setIsCreateIssueOpen(false)}
        onCreate={triggerIssueRefresh}
        workspaceId={workspaceId}
      />

      <CreateSprintModal
        isOpen={isCreateSprintOpen}
        onClose={() => setIsCreateSprintOpen(false)}
        onCreate={triggerIssueRefresh}
        workspaceId={workspaceId}
      />

      <EditSprintModal
        sprint={selectedSprint}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={triggerIssueRefresh}
      />

      <CreateEpicModal
        isOpen={isCreateEpicOpen}
        onClose={() => setIsCreateEpicOpen(false)}
        onCreate={triggerIssueRefresh}
        workspaceId={workspaceId}
      />

      <IssueDetailsModal
        key={selectedIssue?.id}
        issue={selectedIssue}
        workspaceId={workspaceId}
        onClose={() => setSelectedIssue(null)}
        onUpdated={triggerIssueRefresh}
        onOpenIssue={(issue) =>
          setSelectedIssue({ id: issue.id }) // ✅ FIXED
        }
        onDelete={handleDeleteIssue}
      />

      <EpicDetailsModal
        epic={selectedEpicDetails}
        issues={backlogIssuesData.filter(
          (i) => i.epic?.id === selectedEpicDetails?.id
        )}
        isOpen={!!selectedEpicDetails}
        onClose={() => setSelectedEpicDetails(null)}
      />
    </div>
  );
}