import { useState } from "react";
import WorkspaceService from "../../services/WorkspaceService";
import { useAuth } from "../../context/AuthContext";

export default function InviteMemberModal({ workspaceId, onClose }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("MEMBER");
  const { token } = useAuth();

  const handleInvite = async () => {
    const invitationData = {
      email: email,
      role: role
    };
    try {
      await WorkspaceService.inviteUser(
        workspaceId,
        invitationData,
        token
      );

      alert("Invitation sent!");
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded-lg shadow w-96">

        <h2 className="text-xl font-semibold mb-4">
          Invite Member
        </h2>

        <input
          type="email"
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border w-full p-2 rounded mb-3"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border w-full p-2 rounded mb-4"
        >
          <option value="MEMBER">Member</option>
          <option value="ADMIN">Admin</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="border px-3 py-1 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleInvite}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Send Invite
          </button>
        </div>

      </div>
    </div>
  );
}