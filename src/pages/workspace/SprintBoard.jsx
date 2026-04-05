import { useEffect, useState } from "react";
import IssueService from "../../services/IssueService";
import { useRefreshContext } from "../../context/RefreshContext";
import SprintBoardIssueCard from "../../components/cards/SprintBoardIssueCard";

export default function SprintBoard({ workspaceId, sprintId }) {

  const [issues, setIssues] = useState([]);
  const { issueFlag, sprintFlag } = useRefreshContext();

  const loadIssues = async () => {
    if (!workspaceId || !sprintId) return;

    try {
      const data = await IssueService.getIssuesBySprint(
        workspaceId,
        sprintId
      );

      setIssues(data || []);

    } catch (err) {
      console.error("Failed to load issues:", err);
      setIssues([]);
    }
  };

  useEffect(() => {
    loadIssues();
  }, [workspaceId, sprintId, issueFlag, sprintFlag]);

  return (
    <div className="grid grid-cols-3 gap-6">

      {["TODO", "IN_PROGRESS", "DONE"].map(status => (

        <div key={status}>

          <h2 className="font-bold mb-3">
            {status.replace("_", " ")}
          </h2>

          {issues
            .filter(issue => issue.status === status)
            .map(issue => (

              <SprintBoardIssueCard
                key={issue.id}
                issue={issue}
                onClick={() => {}}
              />

          ))}

        </div>

      ))}

    </div>
  );
}