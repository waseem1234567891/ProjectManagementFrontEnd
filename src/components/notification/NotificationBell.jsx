import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useNotifications from "../../hooks/useNotifications";
import NotificationService from "../../services/NotifiicationService"
import { useAuth } from "../../context/AuthContext";

export default function NotificationBell({ onOpenIssue }) {
  const { user, token } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user) return;

    NotificationService.getAll(user.userId)
      .then(setNotifications);
  }, [user]);

  useNotifications(token, (notif) => {
    setNotifications((prev) => [notif, ...prev]);

    toast(notif.message, { icon: "🔔" });
  });

  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}>
        🔔 {unread > 0 && `(${unread})`}
      </button>

      {open && (
        <div className="absolute right-0 w-80 bg-white shadow rounded p-2 max-h-96 overflow-y-auto">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-2 border-b cursor-pointer ${
                !n.read ? "bg-gray-100" : ""
              }`}
              onClick={() => {
                NotificationService.markRead(n.id);

                if (n.issueId) {
                  onOpenIssue?.({ id: n.issueId });
                }
              }}
            >
              {n.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}