import { useState } from "react";

function getInitials(name) {
  if (!name) return "?";

  const parts = name.split(" ");
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }

  return (
    parts[0].charAt(0) +
    parts[1].charAt(0)
  ).toUpperCase();
}

export default function WorkspaceMembers({ members = [] }) {
  const [open, setOpen] = useState(false);

  const visibleMembers = members.slice(0, 4);
  const extraCount = members.length - visibleMembers.length;

  return (
    <div className="relative">

      {/* Avatar Group */}
      <div
        className="flex -space-x-2 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {visibleMembers.map((m) => (
          <div
            key={m.id}
            className="w-8 h-8 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center border-2 border-white"
          >
            {getInitials(m.name)}
          </div>
        ))}

        {extraCount > 0 && (
          <div className="w-8 h-8 rounded-full bg-gray-300 text-xs flex items-center justify-center border-2 border-white">
            +{extraCount}
          </div>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-lg z-10">

          {members.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-3 border-b last:border-b-0"
            >

              <div className="flex items-center gap-2">

                <div className="w-7 h-7 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
                  {getInitials(m.name)}
                </div>

                <span className="text-sm">
                  {m.name}
                </span>

              </div>

              <span className="text-xs text-gray-500">
                {m.role}
              </span>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}