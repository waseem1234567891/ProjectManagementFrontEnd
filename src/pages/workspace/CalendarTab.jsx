import { useMemo, useState, useEffect } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useRefreshContext } from "../../context/RefreshContext";

import useWorkspaceIssues from "../../hooks/useWorkspaceIssues";
import useIssueFilters from "../../hooks/useIssueFilters";
import useWorkspaceMembers from "../../hooks/useWorkspaceMembers";

import IssueDetailsModal from "../../components/models/IssueDetailsModal";
import FilterBar from "../../components/filters/FilterBar";

const locales = { "en-US": enUS };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function CalendarTab({ workspaceId }) {
  const { allIssues, loading, createIssue, fetchIssues } = useWorkspaceIssues(workspaceId);
  const { members } = useWorkspaceMembers(workspaceId);
  const { issueFlag } = useRefreshContext();

  // 🔥 Shared filters — make sure issues is always an array
  const { filters, setFilters, filteredIssues } = useIssueFilters(allIssues || []);

  const [selectedIssue, setSelectedIssue] = useState(null);

  // 🔄 Refetch issues when workspace changes or issueFlag triggers
  useEffect(() => {
    if (workspaceId) fetchIssues();
  }, [workspaceId, issueFlag, fetchIssues]);

  // 🔹 Convert filtered issues → calendar events
  const events = useMemo(() => {
    return filteredIssues
      .filter((issue) => issue.dueDate)
      .map((issue) => ({
        id: issue.id,
        title: issue.title,
        start: new Date(issue.dueDate),
        end: new Date(issue.dueDate),
        allDay: true,
        issue,
        style: {
          backgroundColor:
            issue.status === "DONE"
              ? "#22c55e"
              : issue.status === "IN_PROGRESS"
              ? "#3b82f6"
              : "#f59e0b",
          borderRadius: "6px",
          border: "none",
          color: "white",
        },
      }));
  }, [filteredIssues]);

  const epics = useMemo(() => {
  return Array.from(
    new Map(
      (allIssues || [])
        .filter((i) => i.epic)
        .map((i) => [i.epic.id, i.epic])
    ).values()
  );
}, [allIssues]);

  if (loading) return <p>Loading calendar...</p>;

  return (
    <>
      {/* 🔥 FILTER BAR */}
      <FilterBar filters={filters} setFilters={setFilters} users={members} epics={epics}/>

      {/* 📅 CALENDAR */}
      <div className="h-[650px] bg-white p-4 rounded-xl shadow">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          selectable
          popup
          onSelectEvent={(event) => setSelectedIssue(event.issue)}
          onSelectSlot={async (slot) => {
            const title = prompt("Enter task title");
            if (!title) return;

            try {
              await createIssue({
                title,
                dueDate: slot.start,
              });
            } catch (err) {
              console.error("Create failed:", err);
            }
          }}
        />
      </div>

      {/* 🧾 ISSUE DETAILS MODAL */}
      {selectedIssue && (
        <IssueDetailsModal
          issue={selectedIssue}
          workspaceId={workspaceId}
          onClose={() => setSelectedIssue(null)}
          onUpdated={fetchIssues}
        />
      )}
    </>
  );
}