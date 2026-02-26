import { useState } from "react";
import TeamManagedWorkspace from "./TeamManagedWorkspace";
import CompanyManagedWorkspace from "./CompanyManagedWorkspace";
import KanbanWorkspace from "./KanbanWorkspace";
import SummaryTab from "./SummaryTab";
import BacklogTab from "./BacklogTab";

export default function WorkspacePage({ workspace }) {
  const [activeTab, setActiveTab] = useState("Summary");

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
  ];

  return (
    <div>
      {/* Workspace Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold">{workspace.name}</h1>
        <p className="text-gray-600">{workspace.description}</p>
      </div>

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
        {activeTab === "Summary" && <SummaryTab workspace={workspace} />}
        {activeTab === "Timeline" && <p>Timeline content here...</p>}
        {activeTab === "Backlog" && <BacklogTab/>}
        {activeTab === "Active Sprint" && <p>Active Sprint content here...</p>}
        {activeTab === "Calendar" && <p>Calendar content here...</p>}
        {activeTab === "Report" && <p>Report content here...</p>}
        {activeTab === "List" && <p>List content here...</p>}
        {activeTab === "Forms" && <p>Forms content here...</p>}
      </div>
    </div>
  );
}
