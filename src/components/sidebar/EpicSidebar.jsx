import { useState } from "react";

export default function EpicSidebar({
  epics,
  selectedEpic,
  onSelectEpic,
  onViewEpic,
}) {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="w-64 bg-white border rounded-lg p-3 h-fit">
      <h4 className="font-semibold mb-2">Epics</h4>

      <div onClick={() => onSelectEpic("")} className="cursor-pointer mb-1">
        All Issues
      </div>

      <div onClick={() => onSelectEpic("no-epic")} className="cursor-pointer mb-1">
        No Epic
      </div>

      {epics?.map((epic) => (
        <div
          key={epic.id}
          className="flex justify-between items-center mb-1 px-2 py-1 rounded text-white"
          style={{ backgroundColor: epic.colour || "#6b7280" }}
        >
          {/* LEFT → select epic */}
          <span
            onClick={() => onSelectEpic(epic.id)}
            className="cursor-pointer flex-1"
          >
            {epic.name}
          </span>

          {/* RIGHT → ... menu */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenMenu((prev) => (prev === epic.id ? null : epic.id))
              }
              className="px-1"
            >
              ⋯
            </button>

            {openMenu === epic.id && (
              <div className="absolute right-0 mt-1 bg-white text-black border rounded shadow z-10">
                <div
                  onClick={() => {
                    onViewEpic(epic);
                    setOpenMenu(null);
                  }}
                  className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                >
                  View Details
                </div>

                <div className="px-3 py-1 hover:bg-gray-100 cursor-pointer">
                  Edit (later)
                </div>

                <div className="px-3 py-1 hover:bg-gray-100 cursor-pointer text-red-500">
                  Delete (later)
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}