import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function WorkspaceHeader({
  workspace,
  members = [],
  canInvite,
  onInvite,
  onSettings,
  onRemoveMember,
  onChangeRole,
  onLeaveWorkspace,
  onViewProfile
}) {
  const { user } = useAuth();
  const [showMembers, setShowMembers] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  if (!workspace) return null;

  return (
    <div className="bg-white shadow rounded-lg p-3 mb-6 flex justify-between items-center flex-wrap">

      {/* Workspace Info */}
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="text-xl font-bold truncate">{workspace.name}</h1>

        {workspace.type && (
          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded truncate">
            {workspace.type.replace("_", " ")}
          </span>
        )}

        {workspace.description && (
          <p className="text-gray-500 text-sm truncate hidden sm:block">
            {workspace.description}
          </p>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 relative">

        {/* Member Avatars */}
        <div className="flex -space-x-2 cursor-pointer" onClick={() => setShowMembers(!showMembers)}>
          {members.slice(0, 4).map((member) => (
            <div
              key={member.id}
              className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs border-2 border-white"
              title={member.email}
            >
              {member.email?.charAt(0).toUpperCase()}
            </div>
          ))}
          {members.length > 4 && (
            <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs border-2 border-white">
              +{members.length - 4}
            </div>
          )}
        </div>

        {/* Members Dropdown */}
        {showMembers && (
          <div className="absolute right-0 top-10 w-72 bg-white shadow-lg border rounded-lg p-3 z-20">
            <p className="text-sm font-semibold mb-2">Workspace Members</p>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {members.map((member) => {
                const isCurrentUser = member.userId === user?.userId;
                return (
                  <div key={member.id} className="flex justify-between items-center text-sm relative">
                    <div>
                      <p className="truncate">{member.email}</p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          member.role === "ADMIN"
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {member.role}
                      </span>
                    </div>

                    {/* 3 Dot Menu */}
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === member.id ? null : member.id)
                      }
                      className="px-2 text-gray-500 hover:text-black"
                    >
                      ⋮
                    </button>

                    {/* Member Actions */}
                    {openMenu === member.id && (
                      <div className="absolute right-0 top-6 bg-white border shadow rounded w-40 z-30">
                        <button
                          onClick={() => onViewProfile(member)}
                          className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                        >
                          View Profile
                        </button>

                        {canInvite && member.role !== "ADMIN" && (
                          <button
                            onClick={() => onChangeRole(member, "ADMIN")}
                            className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                          >
                            Make Admin
                          </button>
                        )}

                        {canInvite && !isCurrentUser && (
                          <button
                            onClick={() => onRemoveMember(member)}
                            className="block w-full text-left px-3 py-2 hover:bg-red-100 text-red-600"
                          >
                            Remove Member
                          </button>
                        )}

                        {isCurrentUser && (
                          <button
                            onClick={() => onLeaveWorkspace(member)}
                            className="block w-full text-left px-3 py-2 hover:bg-red-100 text-red-600"
                          >
                            Leave Workspace
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Invite Button */}
            {canInvite && (
              <button
                onClick={onInvite}
                className="w-full mt-2 bg-green-600 text-white py-1.5 rounded hover:bg-green-700 text-sm"
              >
                Invite Member
              </button>
            )}
          </div>
        )}

        {/* Settings Button */}
        <button
          onClick={onSettings}
          className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 text-sm"
        >
          Settings
        </button>
      </div>
    </div>
  );
}