import { useEffect, useState, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRefreshContext } from "../../context/RefreshContext";
import IssueService from "../../services/IssueService";
import SprintService from "../../services/SprintService";
import EpicService from "../../services/EpicService";
import EpicSidebar from "../../components/sidebar/EpicSidebar";

import CreateIssueModal from "../../components/models/CreateIssueModal";
import CreateSprintModal from "../../components/models/CreateSprintModal";
import IssueDetailsModal from "../../components/models/IssueDetailsModal";
import EditSprintModal from "../../components/models/EditSprintModal";
import CreateEpicModal from "../../components/models/CreateEpicModal";

import SprintCard from "../../components/cards/SprintCard";
import SprintIssueCard from "../../components/cards/SprintIssueCard";
import BacklogIssueCard from "../../components/cards/BacklogIssueCard";
import EpicDetailsModal from "../../components/models/EpicDetailsModal";

export default function BacklogTab({ workspaceId, onSprintStarted }) {
  const { token } = useAuth();
  const { issueFlag,sprintFlag, triggerIssueRefresh } = useRefreshContext();

  const [sprints, setSprints] = useState([]);
  const [sprintIssues, setSprintIssues] = useState({});
  const [backlogIssues, setBacklogIssues] = useState([]);
  const [epics, setEpics] = useState([]);

  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);

  const [isCreateIssueOpen, setIsCreateIssueOpen] = useState(false);
  const [isCreateSprintOpen, setIsCreateSprintOpen] = useState(false);
  const [isCreateEpicOpen, setIsCreateEpicOpen] = useState(false);

  const [selectedSprint, setSelectedSprint] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [selectedEpicSidebar, setSelectedEpicSidebar] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [collapsedEpics, setCollapsedEpics] = useState({});
  const [selectedEpicDetails, setSelectedEpicDetails] = useState(null);

  const toggleEpic = (epicId) => {
    setCollapsedEpics((prev) => ({
      ...prev,
      [epicId]: !prev[epicId],
    }));
  };

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const [sprintList, backlog, epicsList] = await Promise.all([
        SprintService.getSprints(workspaceId),
        IssueService.getBacklogIssues(workspaceId),
        EpicService.getEpics(workspaceId),
      ]);

      setSprints(sprintList);
      setBacklogIssues(backlog);
      setEpics(epicsList);

      const sprintIssueEntries = await Promise.all(
        sprintList.map(async (sprint) => {
          const issues = await IssueService.getIssuesBySprint(
            workspaceId,
            sprint.id
          );
          return [sprint.id, issues];
        })
      );

      setSprintIssues(Object.fromEntries(sprintIssueEntries));
    } catch (err) {
      console.error("Failed to load backlog:", err);
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  useEffect(() => {
    if (!workspaceId || !token) return;
    loadData();
  }, [workspaceId, token, issueFlag, sprintFlag, loadData]);

  const activeSprint = sprints.find((s) => s.status === "active");
  const epicIssues = backlogIssues.filter(
  (i) => i.epic?.id === selectedEpicDetails?.id
   );
  const handleStartSprint = async (sprintId) => {
    if (activeSprint) {
      alert("There is already an active sprint.");
      return;
    }

    try {
      const updated = await SprintService.startSprint(workspaceId, sprintId);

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

  const filteredBacklogIssues = backlogIssues.filter((issue) => {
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

  return (
    <div className="p-6">
      <div className="flex gap-4">

        {/* Sidebar */}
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
              <button onClick={() => setIsSidebarOpen((p) => !p)} className="border px-2 py-1 rounded">
                {isSidebarOpen ? "Hide Epics" : "Show Epics"}
              </button>

              <h2 className="text-2xl font-semibold">Backlog</h2>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setIsCreateSprintOpen(true)} className="bg-green-600 text-white px-2 py-1 rounded">+ Sprint</button>
              <button onClick={() => setIsCreateIssueOpen(true)} className="bg-blue-600 text-white px-2 py-1 rounded">+ Issue</button>
              <button onClick={() => setIsCreateEpicOpen(true)} className="bg-purple-600 text-white px-2 py-1 rounded">+ Epic</button>
            </div>
          </div>

          {loading && <p>Loading...</p>}

          {!loading && (
            <>
              {/* SPRINTS */}
              {sprints.map((sprint) => (
                <div key={sprint.id} className="mb-6 border rounded-lg bg-white">
                  <SprintCard
                    sprint={sprint}
                    onStart={handleStartSprint}
                    onEdit={handleEditSprint}
                    onDelete={handleDeleteSprint}
                    disableStart={!!activeSprint && activeSprint.id !== sprint.id}
                  />

                  <div className="p-3">
                    {(sprintIssues[sprint.id] || []).map((issue) => (
                      <SprintIssueCard
                        key={issue.id}
                        issue={issue}
                        onClick={setSelectedIssue}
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
                        style={{ backgroundColor: group.epic?.color || "#888" }}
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
                            onClick={setSelectedIssue}
                          />
                        ))}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* MODALS */}
      <CreateIssueModal isOpen={isCreateIssueOpen} onClose={() => setIsCreateIssueOpen(false)} onCreate={(i) => setBacklogIssues((p) => [i, ...p])} workspaceId={workspaceId} />
      <CreateSprintModal isOpen={isCreateSprintOpen} onClose={() => setIsCreateSprintOpen(false)} onCreate={(s) => setSprints((p) => [s, ...p])} workspaceId={workspaceId} />
      <EditSprintModal sprint={selectedSprint} isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} onSave={loadData} />
      <CreateEpicModal isOpen={isCreateEpicOpen} onClose={() => setIsCreateEpicOpen(false)} onCreate={(e) => setEpics((p) => [...p, e])} workspaceId={workspaceId} />
      <IssueDetailsModal issue={selectedIssue} workspaceId={workspaceId} onClose={() => setSelectedIssue(null)} onUpdated={loadData} />
       <EpicDetailsModal
        epic={selectedEpicDetails}
        issues={epicIssues}
        isOpen={!!selectedEpicDetails}
        onClose={() => setSelectedEpicDetails(null)}
         />
    </div>
  );
}