import { useEffect, useState } from "react";
import SprintService from "../../services/SprintService";
import IssueService from "../../services/IssueService";
import EpicService from "../../services/EpicService";
import ActivityService from "../../services/ActivityService";
import ActivityFeed from "../../components/cards/ActivityFeed";

export default function SummaryTab({ workspace }) {
  const [sprint, setSprint] = useState(null);
  const [allIssues, setAllIssues] = useState([]);
  const [sprintIssues, setSprintIssues] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    if (workspace?.id) {
      loadSummary();
    }
  }, [workspace?.id]);

  const loadSummary = async () => {
    try {
      let activeSprint = null;

      // Fetch active sprint
      try {
        const sprintResponse = await SprintService.getActiveSprint(workspace.id);

        if (sprintResponse?.message === "No active sprint found") {
          setSprint(null);
        } else {
          activeSprint = sprintResponse;
          setSprint(sprintResponse);
        }
      } catch (error) {
        console.error("Failed to fetch active sprint", error);
        setSprint(null);
      }

      // Fetch workspace issues, epics and activities in parallel
      const [workspaceIssues, workspaceEpics, activityData] =
        await Promise.all([
          IssueService.getAllIssuesOfWorkspace(workspace.id),
          EpicService.getEpics(workspace.id),
          ActivityService.getWorkspaceActivity(workspace.id),
        ]);

      setAllIssues(workspaceIssues);
      setActivities(activityData);

      // Fetch sprint issues if active sprint exists
      if (activeSprint) {
        const sprintIssuesData = await IssueService.getIssuesBySprint(
          workspace.id,
          activeSprint.id
        );
        setSprintIssues(sprintIssuesData);
      } else {
        setSprintIssues([]);
      }

      // Build epic progress using epics + issues
      const epicMap = workspaceEpics.map((epic) => ({
        id: epic.id,
        name: epic.name,
        total: 0,
        done: 0,
      }));

      workspaceIssues.forEach((issue) => {
        if (issue.epic) {
          const epic = epicMap.find((e) => e.id === issue.epic.id);
          if (epic) {
            epic.total += 1;
            if (issue.status === "DONE") {
              epic.done += 1;
            }
          }
        }
      });

      epicMap.forEach((epic) => {
        epic.progress = epic.total
          ? Math.round((epic.done / epic.total) * 100)
          : 0;
      });

      setEpicProgress(epicMap);
    } catch (err) {
      console.error("Failed to load summary:", err);
    }
  };

  const [epicProgress, setEpicProgress] = useState([]);

  // Workspace-wide stats
  const workspaceStats = {
    TODO: allIssues.filter((i) => i.status === "TODO").length,
    IN_PROGRESS: allIssues.filter((i) => i.status === "IN_PROGRESS").length,
    IN_REVIEW: allIssues.filter((i) => i.status === "IN_REVIEW").length,
    DONE: allIssues.filter((i) => i.status === "DONE").length,
  };

  // Sprint stats
  const totalSprint = sprintIssues.length;
  const doneSprint = sprintIssues.filter(
    (i) => i.status === "DONE"
  ).length;
  const sprintProgress = totalSprint
    ? Math.round((doneSprint / totalSprint) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-semibold">{workspace.name}</h2>
        <p className="text-gray-500 mt-1">{workspace.description}</p>
      </div>

      {/* Workspace-wide Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(workspaceStats).map(([key, value]) => (
          <div key={key} className="bg-white p-4 rounded-2xl shadow">
            <p className="text-sm text-gray-500">
              {key.replace("_", " ")}
            </p>
            <p className="text-xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      {/* Epic Progress */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Epic Progress</h3>

        {epicProgress.length > 0 ? (
          epicProgress.map((epic) => (
            <div key={epic.id} className="mb-4">
              <div className="flex justify-between mb-1">
                <span className="font-medium">{epic.name}</span>
                <span className="text-sm text-gray-500">
                  {epic.done}/{epic.total}
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${epic.progress}%` }}
                />
              </div>

              <p className="text-xs text-gray-500 mt-1">
                {epic.progress}% completed
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No epics found</p>
        )}
      </div>

      {/* Active Sprint */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-2">Active Sprint</h3>

        {sprint ? (
          <>
            <p className="text-lg font-medium">{sprint.name}</p>

            <p className="text-sm text-gray-500">
              {new Date(sprint.startDate).toLocaleDateString()} →{" "}
              {new Date(sprint.endDate).toLocaleDateString()}
            </p>

            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{sprintProgress}%</span>
              </div>

              <div
                className="w-full bg-gray-200 rounded-full h-3"
                role="progressbar"
                aria-valuenow={sprintProgress}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${sprintProgress}%` }}
                />
              </div>

              <p className="text-sm text-gray-600 mt-2">
                {doneSprint} / {totalSprint} issues completed
              </p>
            </div>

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