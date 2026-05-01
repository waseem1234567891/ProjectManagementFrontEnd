import { useState } from "react";
import NotificationBell from"../components/notification/NotificationBell.jsx";
import IssueDetailsModal from "../components/models/IssueDetailsModal.jsx";
import useWorkspaces  from "../hooks/useWorkspaces.js";
import { useAuth } from "../context/AuthContext.jsx";
import Breadcrumbs from "../components/navigation/Breadcrumbs.jsx";
import { useNavigate } from "react-router-dom";

import WorkspaceSidebar from "../components/WorkspaceSidebar";
import CreateWorkspaceModal from "../components/models/CreateWorkspaceModal";
import InviteMemberModal from "../components/models/InviteMemberModal";


import WorkspacePage from "../pages/workspace/WorkspacePage";

export default function Dashboard() {
  const {
    workspaces,
    selectedWorkspace,
    setSelectedWorkspace,
    loading,
  } = useWorkspaces();

  const { user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);

  // 🔥 GLOBAL ISSUE MODAL (for notifications)
  const [selectedIssue, setSelectedIssue] = useState(null);

  const breadcrumbItems = [
  {
    label: "Dashboard",
    onClick: () => navigate("/dashboard"),
  },
  ...(selectedWorkspace
    ? [
        {
          label: selectedWorkspace.name,
          onClick: () =>
            navigate(`/workspace/${selectedWorkspace.id}`),
        },
      ]
    : []),
];

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <WorkspaceSidebar
        workspaces={workspaces}
        selectedWorkspace={selectedWorkspace}
        onSelectWorkspace={setSelectedWorkspace}
        onCreateWorkspace={() => setOpen(true)}
        loading={loading}
      />

      {/* MAIN */}
      <main className="flex-1 flex flex-col bg-gray-50 overflow-hidden">

        {/* 🔥 TOP BAR */}
        <div className="flex justify-between items-center p-4 border-b bg-white">
          <Breadcrumbs items={breadcrumbItems} />

          {/* 🔔 NOTIFICATION BELL */}
          {user && (
            <NotificationBell
              onOpenIssue={(issue) =>
                setSelectedIssue(issue)
              }
            />
          )}
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-6">

          {loading && <p>Loading workspaces...</p>}

          {!loading && selectedWorkspace && (
            <WorkspacePage
              key={selectedWorkspace.id}
              workspace={selectedWorkspace}
              workspaceName={selectedWorkspace.name}
              onInvite={() => setInviteOpen(true)}
            />
          )}

          {!loading && !selectedWorkspace && (
            <p className="text-gray-600">
              Select a workspace from the left menu
            </p>
          )}
        </div>
      </main>

      {/* MODALS */}

      {open && (
        <CreateWorkspaceModal
          onClose={() => setOpen(false)}
        />
      )}

      {inviteOpen && selectedWorkspace && (
        <InviteMemberModal
          workspaceId={selectedWorkspace.id}
          onClose={() => setInviteOpen(false)}
        />
      )}

      {/* 🔥 GLOBAL ISSUE MODAL (triggered from notifications) */}
      {selectedIssue && (
        <IssueDetailsModal
          issue={selectedIssue}
          workspaceId={selectedWorkspace?.id}
          onClose={() => setSelectedIssue(null)}
          onUpdated={(updatedIssue) => {
            // optional: update UI if needed
          }}
        />
      )}
    </div>
  );
}