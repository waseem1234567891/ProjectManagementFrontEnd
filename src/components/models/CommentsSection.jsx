import { useState } from "react";
import CommentService from "../../services/CommentService";

export function CommentsSection({
  comments,
  loading,
  newComment,
  setNewComment,
  onAdd,
  onDelete,
  onUpdate,
  currentUserId,
  token,
  issueId,
  users = [] // ✅ NEW
}) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [files, setFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState({});

  // ✅ MENTION STATE
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditText(comment.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    onUpdate(id, editText);
    setEditingId(null);
  };

  const downloadFile = async (file) => {
    try {
      const url = await CommentService.downloadAttachment(issueId, file.id, token);

      if (file.fileType.startsWith("image")) {
        setImagePreviews(prev => ({ ...prev, [file.id]: url }));
      } else {
        const a = document.createElement("a");
        a.href = url;
        a.download = file.fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error("Error downloading file:", err);
    }
  };

  // ✅ HANDLE TYPING (@mention detection)
  const handleChange = (e) => {
    const value = e.target.value;
    setNewComment(value);

    const match = value.match(/@(\w*)$/);

    if (match) {
      const query = match[1].toLowerCase();

      const filtered = users.filter((u) =>
        u.name?.toLowerCase().includes(query)
      );

      setFilteredUsers(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // ✅ SELECT USER
  const selectUser = (user) => {
    const updated = newComment.replace(/@\w*$/, `@${user.name} `);
    setNewComment(updated);
    setShowSuggestions(false);
  };

  return (
    <div>
      <h3 className="font-semibold mb-2">Comments</h3>

      {/* ADD COMMENT */}
      <div className="relative">
        <textarea
          value={newComment}
          onChange={handleChange} // ✅ updated
          className="w-full border p-2 rounded"
          placeholder="Write a comment... use @ to mention"
        />

        {/* ✅ MENTION DROPDOWN */}
        {showSuggestions && filteredUsers.length > 0 && (
          <div className="absolute z-10 bg-white border rounded shadow w-full mt-1 max-h-40 overflow-y-auto">
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                onClick={() => selectUser(u)}
                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {u.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <input
        type="file"
        multiple
        onChange={(e) => setFiles([...e.target.files])}
      />

      <button
        onClick={() => {
          onAdd(newComment, files);
          setFiles([]);
          setShowSuggestions(false);
        }}
        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded"
      >
        Add Comment
      </button>

      {/* LIST */}
      <div className="mt-4 space-y-2 max-h-64 overflow-y-auto">
        {loading ? (
          <p>Loading...</p>
        ) : (
          comments.map((c) => {
            const isAuthor = c.authorId === currentUserId;

            return (
              <div key={c.id} className="border p-2 rounded text-sm">
                {/* HEADER */}
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{c.authorName || "User"}</span>
                  <span>{new Date(c.createdAt).toLocaleString()}</span>
                </div>

                {/* EDIT MODE */}
                {editingId === c.id ? (
                  <>
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full border mt-2 p-1 rounded"
                    />
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => saveEdit(c.id)}
                        className="bg-green-600 text-white px-2 py-1 rounded text-xs"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="border px-2 py-1 rounded text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* CONTENT */}
                    <p className="mt-1">
                     {c.content.split(/(@\w+)/g).map((part, i) =>
                     part.startsWith("@") ? (
                     <span key={i} className="text-blue-600 font-medium">
                    {part}
                   </span>
                    ) : (
                    part
                    )
                   )}
                  </p>

                    {/* ATTACHMENTS */}
                    {c.attachments?.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {c.attachments.map((file) => {
                          const isImage = file.fileType.startsWith("image");
                          const previewUrl = imagePreviews[file.id];

                          return (
                            <div key={file.id}>
                              {isImage ? (
                                previewUrl ? (
                                  <img
                                    src={previewUrl}
                                    alt={file.fileName}
                                    className="w-32 rounded border"
                                  />
                                ) : (
                                  <button
                                    onClick={() => downloadFile(file)}
                                    className="text-blue-600 underline text-xs"
                                  >
                                    📎 {file.fileName} (preview)
                                  </button>
                                )
                              ) : (
                                <button
                                  onClick={() => downloadFile(file)}
                                  className="text-blue-600 underline text-xs"
                                >
                                  📎 {file.fileName}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* ACTIONS */}
                    {isAuthor && (
                      <div className="flex gap-2 mt-2 text-xs">
                        <button
                          onClick={() => startEdit(c)}
                          className="text-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(c.id)}
                          className="text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}