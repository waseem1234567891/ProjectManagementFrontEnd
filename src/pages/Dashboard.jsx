import { useState } from "react";

import useWorkspaces  from "../hooks/useWorkspaces.js";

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

  const [open, setOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <div className="flex h-screen">

      <WorkspaceSidebar
        workspaces={workspaces}
        selectedWorkspace={selectedWorkspace}
        onSelectWorkspace={setSelectedWorkspace}
        onCreateWorkspace={() => setOpen(true)}
        loading={loading}
      />

      <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">

        {loading && <p>Loading workspaces...</p>}

        {!loading && selectedWorkspace && (
          <WorkspacePage
            key={selectedWorkspace.id}
            workspace={selectedWorkspace}
            onInvite={() => setInviteOpen(true)}
          />
        )}

        {!loading && !selectedWorkspace && (
          <p className="text-gray-600">
            Select a workspace from the left menu
          </p>
        )}

      </main>

      {open && (
        <CreateWorkspaceModal onClose={() => setOpen(false)} />
      )}

      {inviteOpen && selectedWorkspace && (
        <InviteMemberModal
          workspaceId={selectedWorkspace.id}
          onClose={() => setInviteOpen(false)}
        />
      )}

    </div>
  );
}