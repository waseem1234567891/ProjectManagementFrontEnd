import { useEffect, useState } from "react";
import SprintService from "../../services/SprintService";
import IssueService from "../../services/IssueService";
import EpicService from "../../services/EpicService"
import ActivityService from "../../services/ActivityService";
import ActivityFeed from "../../components/cards/ActivityFeed";

export default function SummaryTab({ workspace }) {
  const [sprint, setSprint] = useState(null);
  const [allIssues, setAllIssues] = useState([]);
  const [sprintIssues, setSprintIssues] = useState([]);
  const [epics, setEpics] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    loadSummary();
  }, [workspace.id]);

  const loadSummary = async () => {
    try {
      // Fetch active sprint
      const activeSprint = await SprintService.getActiveSprint(workspace.id);
      setSprint(activeSprint);

      // Fetch all workspace issues
      const workspaceIssues = await IssueService.getAllIssuesOfWorkspace(workspace.id);
      setAllIssues(workspaceIssues);

      // Fetch sprint issues if active sprint exists
      if (activeSprint) {
        const sprintIssuesData = await IssueService.getIssuesBySprint(workspace.id, activeSprint.id);
        setSprintIssues(sprintIssuesData);
      }

      // Fetch epics
      const workspaceEpics = await EpicService.getEpics(workspace.id);
      setEpics(workspaceEpics);

      // Fetch activity feed
      const activityData = await ActivityService.getWorkspaceActivity(workspace.id);
      setActivities(activityData);

    } catch (err) {
      console.error("Failed to load summary:", err);
    }
  };

  // Workspace-wide stats
  const workspaceStats = {
    TODO: allIssues.filter(i => i.status === "TODO").length,
    IN_PROGRESS: allIssues.filter(i => i.status === "IN_PROGRESS").length,
    IN_REVIEW: allIssues.filter(i => i.status === "IN_REVIEW").length,
    DONE: allIssues.filter(i => i.status === "DONE").length
  };

  // Sprint stats
  const totalSprint = sprintIssues.length;
  const doneSprint = sprintIssues.filter(i => i.status === "DONE").length;
  const sprintProgress = totalSprint ? Math.round((doneSprint / totalSprint) * 100) : 0;

  // Epic progress
  // Group issues by epic id
const epicProgress = [];
allIssues.forEach(issue => {
  if (issue.epic) {
    let epic = epicProgress.find(e => e.id === issue.epic.id);
    if (!epic) {
      epic = {
        id: issue.epic.id,
        name: issue.epic.name,
        total: 0,
        done: 0
      };
      epicProgress.push(epic);
    }
    epic.total += 1;
    if (issue.status === "DONE") epic.done += 1;
  }
});

// Calculate percentage
epicProgress.forEach(epic => {
  epic.progress = epic.total ? Math.round((epic.done / epic.total) * 100) : 0;
});

  return (
    <div className="space-y-6">

      {/* Workspace Header */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-semibold">{workspace.name}</h2>
        <p className="text-gray-500 mt-1">{workspace.description}</p>
      </div>

      {/* Workspace-wide Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(workspaceStats).map(([key, value]) => (
          <div key={key} className="bg-white p-4 rounded-2xl shadow">
            <p className="text-sm text-gray-500">{key.replace("_", " ")}</p>
            <p className="text-xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      {/* Epic Progress */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-2">Epic Progress</h3>
        {epicProgress.length ? (
          epicProgress.map(epic => (
            <div key={epic.id} className="mb-4">
              <p className="font-medium">{epic.name} ({epic.done}/{epic.total})</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all duration-500 ease-in-out"
                  style={{ width: `${epic.progress}%` }}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No epics found</p>
        )}
      </div>

      {/* Active Sprint Card */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-2">Active Sprint</h3>

        {sprint ? (
          <>
            <p className="text-lg font-medium">{sprint.name}</p>
            <p className="text-sm text-gray-500">
              {new Date(sprint.startDate).toLocaleDateString()} → {new Date(sprint.endDate).toLocaleDateString()}
            </p>

            {/* Sprint Progress */}
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{sprintProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3" role="progressbar" aria-valuenow={sprintProgress} aria-valuemin="0" aria-valuemax="100">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-500 ease-in-out"
                  style={{ width: `${sprintProgress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {doneSprint} / {totalSprint} issues completed
              </p>
            </div>

            {/* Velocity */}
            {sprint.velocity != null && (
              <p className="mt-4 text-sm text-gray-700">
                Velocity: {sprint.velocity} points
              </p>
            )}
          </>
        ) : (
          <p className="text-gray-500">No active sprint</p>
        )}
      </div>

      {/* Activity Feed */}
      <ActivityFeed activities={activities} />

    </div>
  );
}