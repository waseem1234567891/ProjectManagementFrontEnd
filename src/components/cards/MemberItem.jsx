export default function MemberItem({
  member,
  isCurrentUser,
  permissions,
  onChangeRole,
  onRemoveMember,
}) {
  return (
    <div className="flex justify-between items-center border-b py-3">
      {/* LEFT SIDE */}
      <div>
        <p className="font-medium">
          {member.name}
          {isCurrentUser && (
            <span className="ml-2 text-xs text-blue-600">
              (You)
            </span>
          )}
        </p>

        <p className="text-sm text-gray-500">
          {member.email}
        </p>

        <p className="text-xs text-gray-400">
          Member ID: {member.memberId}
        </p>

        <span className="text-xs text-gray-500 font-medium">
          Role: {member.role}
        </span>
      </div>

      {/* RIGHT SIDE ACTIONS */}
      {permissions.canManageMembers && (
        <div className="flex gap-2">
          {/* MEMBER → ADMIN */}
          {member.role === "MEMBER" && (
            <button
              onClick={() =>
                onChangeRole?.(member, "ADMIN")
              }
              className="text-sm px-3 py-1 bg-gray-100 rounded hover:bg-gray-200"
            >
              Make Admin
            </button>
          )}

          {/* ADMIN → MEMBER */}
          {member.role === "ADMIN" && (
            <button
              onClick={() =>
                onChangeRole?.(member, "MEMBER")
              }
              className="text-sm px-3 py-1 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200"
            >
              Make Member
            </button>
          )}

          {/* Remove */}
          {!isCurrentUser && member.role !== "OWNER" && (
            <button
              onClick={() => onRemoveMember?.(member)}
              className="text-sm px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
            >
              Remove
            </button>
          )}
        </div>
      )}
    </div>
  );
}