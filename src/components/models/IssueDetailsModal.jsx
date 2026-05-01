import { useState, useEffect } from "react";
import useIssue from "../../hooks/useIssue";
import useIssueDetail from "../../hooks/useIssueDetail";
import { CommentsSection } from "./CommentsSection";
import { RightPanel } from "./RightPanel";
import SubtaskList from "./SubtaskList";
import { useAuth } from "../../context/AuthContext";
import EpicService from "../../services/EpicService";
import { useRefreshContext } from "../../context/RefreshContext";
import IssueService from "../../services/IssueService";
import DeleteIssueButton from "../utils/DeleteIssueButton";
import useWorkspaceIssues from "../../hooks/useWorkspaceIssues"

export default function IssueDetailsModal({
  issue,
  workspaceId,
  onClose,
  onUpdated,
  onOpenIssue,
  onDelete,
}) {
  const [newComment, setNewComment] = useState("");
  const [epics, setEpics] = useState([]);

  const [isMaximized, setIsMaximized] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const [subtaskTitle, setSubtaskTitle] = useState("");
  const [loadingSubtask, setLoadingSubtask] = useState(false);

  const { triggerIssueRefresh } = useRefreshContext();
  const { token, user } = useAuth();

  const activeIssueId = issue?.id || null;

  const {
    issue: fullIssue,
    loading: issueLoading,
    fetchIssue,
  } = useIssue(activeIssueId, workspaceId);
  const{moveToBacklog}=useWorkspaceIssues(workspaceId);

  const {
    state,
    setState,
    users,
    usersLoading,
    comments,
    commentsLoading,
    loading,
    addComment,
    saveIssue,
    deleteComment,
    updateComment,
  } = useIssueDetail(fullIssue, workspaceId);

  

  useEffect(() => {
    if (!workspaceId) return;

    const loadEpics = async () => {
      try {
        const data = await EpicService.getEpics(workspaceId);
        setEpics(data);
      } catch (err) {
        console.error("Failed to load epics:", err);
      }
    };

    loadEpics();
  }, [workspaceId]);

  if (!fullIssue || issueLoading || isDeleted) return null;

  const isSubtask = fullIssue?.type === "SUBTASK";

  // CREATE SUBTASK
  const createSubtask = async () => {
    if (!subtaskTitle.trim() || isSubtask) return;

    setLoadingSubtask(true);

    try {
      await IssueService.createSubtask(
        workspaceId,
        fullIssue.id,
        { title: subtaskTitle }
      );

      setSubtaskTitle("");
      await fetchIssue?.();
    } catch (err) {
      console.error("Failed to create subtask:", err);
    } finally {
      setLoadingSubtask(false);
    }
  };

  // DELETE HANDLER (safe)
  const handleDelete = async () => {
  const confirmDelete = window.confirm("Delete this issue?");
  if (!confirmDelete) return;

  setIsDeleted(true);
  onClose?.();

  try {
    await onDelete?.(fullIssue.id);
  } catch (err) {
    console.error(err);
    setIsDeleted(false);
  }
};

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      onClick={isMaximized ? undefined : onClose}
    >
      <div
        className={`bg-white flex flex-col ${
          isMaximized
            ? "w-screen h-screen rounded-none"
            : "w-full max-w-5xl max-h-[90vh] rounded-xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center flex-1 mr-4 gap-2">
            <div className="flex-1">
              <p className="text-xs text-gray-500">
                {fullIssue.issueKey}
              </p>

              <input
                value={state.title}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                className="text-lg font-semibold border rounded px-2 py-1 w-full"
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-2 relative">
            {/* MORE MENU */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu((prev) => !prev);
              }}
              className="text-xl px-2"
            >
              ⋯
            </button>

            {showMenu && (
              <div
                className="absolute right-0 top-10 bg-white border rounded shadow-md w-44 z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <button
            onClick={handleDelete}
           className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-100"
           >
              Delete Issue
            </button>
            <button
              onClick={async () => {
              await moveToBacklog(fullIssue.id);
              triggerIssueRefresh?.();
               onClose();
               }}
               className="text-sm text-orange-600 hover:underline"
               >
                Move to Backlog
              </button>
              </div>
            )}

            {/* MAXIMIZE */}
            <button
              onClick={() =>
                setIsMaximized((prev) => !prev)
              }
              className="text-xl"
            >
              {isMaximized ? "🗗" : "🗖"}
            </button>

            {/* CLOSE */}
            <button onClick={onClose}>✕</button>
          </div>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-4">

              <textarea
                value={state.description || ""}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="w-full border p-2 rounded"
                rows={4}
              />

              {!isSubtask && (
                <div>
                  <h3 className="text-sm font-semibold mb-2">
                    Subtasks
                  </h3>

                  <SubtaskList
                    subtasks={fullIssue.subtasks || []}
                    onOpen={(subtask) =>
                      onOpenIssue?.(subtask)
                    }
                  />

                  <div className="mt-2 flex gap-2">
                    <input
                      value={subtaskTitle}
                      onChange={(e) =>
                        setSubtaskTitle(e.target.value)
                      }
                      className="flex-1 border px-2 py-1 rounded text-sm"
                      placeholder="Add subtask..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          createSubtask();
                        }
                      }}
                    />

                    <button
                      onClick={createSubtask}
                      disabled={loadingSubtask}
                      className="text-blue-600"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <CommentsSection
                comments={comments}
                loading={commentsLoading}
                newComment={newComment}
                setNewComment={setNewComment}
                onAdd={addComment}
                onDelete={deleteComment}
                onUpdate={updateComment}
                currentUserId={user?.userId}
                token={token}
                issueId={fullIssue.id}
                users={users}
              />
            </div>

            <RightPanel
              state={state}
              setState={setState}
              users={users}
              usersLoading={usersLoading}
              epics={epics}
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-2 p-4 border-t">
          <button onClick={onClose}>Cancel</button>

          <button
            onClick={async () => {
              await saveIssue(onUpdated);
              triggerIssueRefresh();
              onClose();
            }}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}