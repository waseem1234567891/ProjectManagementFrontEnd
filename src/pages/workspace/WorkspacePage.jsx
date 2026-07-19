import { useState } from "react";
import WorkspaceHeader from "./WorkspaceHeader";
import useWorkspaceMembers from "../../hooks/useWorkspaceMembers";
import SummaryTab from "./SummaryTab";
import BacklogTab from "./BacklogTab";
import ActiveSprintTab from "./ActiveSprintTab";
import IssueList from "./IssueList";
import SettingsTab from "./SettingsTab";
import { useAuth } from "../../context/AuthContext";
import TimelineTab from "./TimelineTab";
import CalendarTab from "./CalendarTab";
import ReportTab from "./ReportTab";

export default function WorkspacePage({
  workspace,
  onInvite,
}) {
  const [activeTab, setActiveTab] = useState("Summary");
  const { members } = useWorkspaceMembers(workspace?.id);
  const { user } = useAuth();

  const currentMember = members?.find(
    (m) => m.userId === user.userId
  );

  const isAdmin = currentMember?.role === "ADMIN";
  

  if (!workspace) return <p>Loading workspace...</p>;

  const tabs = [
    "Summary",
    "Timeline",
    "Backlog",
    "Active Sprint",
    "Calendar",
    "Report",
    "List",
    "Forms",
    "Settings",
  ];

  const handleRemoveMember = (member) => {
  console.log("remove", member);
};

const handleChangeRole = (member, role) => {
  console.log("change role", member, role);
};

const handleDeleteWorkspace = () => {
  console.log("delete workspace");
};

const handleUpdateWorkspace = (data) => {
  console.log("update workspace", data);
};

  return (
    <div>
      {/* Workspace Header */}
      <WorkspaceHeader
        workspace={workspace}
        members={members}
        onInvite={onInvite}
        canInvite={isAdmin}
        onSettings={() =>
          console.log("Open workspace settings")
        }
      />

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 font-medium ${
              activeTab === tab
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === "Summary" && (
          <SummaryTab workspace={workspace} />
        )}

        {activeTab === "Timeline" && (
          <TimelineTab workspaceId={workspace.id} />
        )}

        {activeTab === "Backlog" && (
          <BacklogTab
            workspaceId={workspace.id}
            onSprintStarted={() =>
              setActiveTab("Active Sprint")
            }
          />
        )}

        {activeTab === "Active Sprint" && (
          <ActiveSprintTab workspaceId={workspace.id} />
        )}

        {activeTab === "Calendar" && (
          <CalendarTab workspaceId={workspace.id} />
        )}

        {activeTab === "Report" && (
          <ReportTab workspaceId={workspace.id} />
        )}

        {activeTab === "List" && (
          <IssueList workspaceId={workspace.id} />
        )}

        {activeTab === "Forms" && (
          <p>Forms content here...</p>
        )}
        {activeTab === "Settings" && (
        <SettingsTab
          workspace={workspace}
          members={members}
          onRemoveMember={handleRemoveMember}
          onChangeRole={handleChangeRole}
          onDeleteWorkspace={() => console.log("delete")}
          onUpdateWorkspace={(data) => console.log(data)}
        />
         )}
      </div>
    </div>
  );
}