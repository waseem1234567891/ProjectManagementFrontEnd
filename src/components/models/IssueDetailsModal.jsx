import { useState,useEffect } from "react";
import useIssueDetail from "../../hooks/useIssueDetail";
import { CommentsSection } from "./CommentsSection";
import { RightPanel } from "./RightPanel";
import { useAuth } from "../../context/AuthContext";
import EpicService from "../../services/EpicService";
import { useRefreshContext } from "../../context/RefreshContext";

export default function IssueDetailsModal({
  issue,
  workspaceId,
  onClose,
  onUpdated,
}) {
  const [newComment, setNewComment] = useState("");
  const [epics, setEpics] = useState([]);
  const { triggerIssueRefresh } = useRefreshContext();

  const { token, user } = useAuth();
  useEffect(() => {
  if (workspaceId) {
    loadEpics();
  }
}, [workspaceId]);

const loadEpics = async () => {
  try {
    const data = await EpicService.getEpics(workspaceId);
    setEpics(data);
  } catch (err) {
    console.error("Failed to load epics:", err);
  }
};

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
  } = useIssueDetail(issue, workspaceId);

  if (!issue) return null;

  

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-5xl rounded-xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex-1 mr-4">
            <p className="text-xs text-gray-500">{issue.issueKey}</p>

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

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-lg"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* LEFT */}
            <div className="col-span-2 space-y-4">
              <textarea
                value={state.description}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="w-full border p-2 rounded"
                rows={4}
                placeholder="Add description..."
              />

              {/* COMMENTS WITH MENTIONS */}
              <CommentsSection
                comments={comments}
                loading={commentsLoading}
                newComment={newComment}
                setNewComment={setNewComment}
                onAdd={async (content, files) => {
                   // extract mentions
                  const mentionedNames = content.match(/@(\w+)/g)?.map(m => m.substring(1)) || [];

                  const mentionedUserIds = users
                 .filter(u => mentionedNames.includes(u.name))
                 .map(u => u.id);
                  await addComment(content, files,mentionedUserIds);
                  setNewComment("");
                }}
                onDelete={deleteComment}
                onUpdate={updateComment}
                currentUserId={user?.userId}
                token={token}
                issueId={issue.id}
                users={users} // ✅ REQUIRED for mentions
              />
            </div>

            {/* RIGHT PANEL */}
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
          <button
            onClick={onClose}
            className="border px-3 py-1 rounded"
          >
            Cancel
          </button>

          <button
           onClick={async () => {
           await saveIssue(onUpdated);  // your existing save logic
           triggerIssueRefresh();        // 🔥 trigger refresh
           onClose();                    // close modal if needed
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