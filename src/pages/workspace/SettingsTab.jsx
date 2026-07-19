import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import MemberItem from "../../components/cards/MemberItem";

export default function SettingsTab({
  workspace,
  members = [],
  onRemoveMember,
  onChangeRole,
  onDeleteWorkspace,
  onUpdateWorkspace,
}) {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (workspace) {
      setName(workspace.name || "");
      setDescription(workspace.description || "");
    }
  }, [workspace]);

  if (!workspace) return null;

  const currentMember = members.find(
    (m) => m.userId === user?.userId
  );

  const role = currentMember?.role || "MEMBER";

  const ROLE_PERMISSIONS = {
    OWNER: {
      canEditWorkspace: true,
      canDeleteWorkspace: true,
      canManageMembers: true,
    },
    ADMIN: {
      canEditWorkspace: true,
      canDeleteWorkspace: false,
      canManageMembers: true,
    },
    MEMBER: {
      canEditWorkspace: false,
      canDeleteWorkspace: false,
      canManageMembers: false,
    },
  };

  const permissions = ROLE_PERMISSIONS[role];

  return (
    <div className="space-y-8">

      {/* WORKSPACE INFO */}
      <div className="bg-white p-4 border rounded space-y-3">
        <h2 className="font-semibold text-lg">
          Workspace Settings
        </h2>

        <input
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={!permissions.canEditWorkspace}
        />

        <textarea
          className="w-full border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={!permissions.canEditWorkspace}
        />

        {permissions.canEditWorkspace && (
          <button
            onClick={() =>
              onUpdateWorkspace?.({ name, description })
            }
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save Changes
          </button>
        )}
      </div>

      {/* MEMBERS */}
      <div className="bg-white p-4 border rounded">
        <h2 className="font-semibold text-lg mb-3">
          Members
        </h2>

        {members.map((member) => (
          <MemberItem
            key={member.memberId}
            member={member}
            isCurrentUser={member.userId === user?.userId}
            permissions={permissions}
            onChangeRole={onChangeRole}
            onRemoveMember={onRemoveMember}
          />
        ))}
      </div>

      {/* DANGER ZONE */}
      <div className="bg-white p-4 border border-red-200 rounded">
        <h2 className="text-red-600 font-semibold">
          Danger Zone
        </h2>

        <p className="text-sm text-gray-500 mb-3">
          This action is permanent.
        </p>

        {permissions.canDeleteWorkspace ? (
          <button
            onClick={onDeleteWorkspace}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Delete Workspace
          </button>
        ) : (
          <p className="text-sm text-gray-500">
            Only OWNER can delete this workspace.
          </p>
        )}
      </div>
    </div>
  );
}