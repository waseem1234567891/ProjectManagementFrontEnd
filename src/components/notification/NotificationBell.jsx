import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useNotifications from "../../hooks/useNotifications";
import NotificationService from "../../services/NotifiicationService";
import { useAuth } from "../../context/AuthContext";

export default function NotificationBell({ onOpenIssue }) {
  const { user, token } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  // Initial fetch
  useEffect(() => {
    if (!user) return;

    NotificationService.getAll(user.userId)
      .then((data) => {
        setNotifications(data || []);
      })
      .catch((err) => {
        console.error("Failed to load notifications", err);
      });
  }, [user]);

  // Realtime websocket notifications
  useNotifications(token, (notif) => {
    setNotifications((prev) => {
      // Prevent duplicates
      const exists = prev.some((n) => n.id === notif.id);

      if (exists) return prev;

      // Keep only latest 15 notifications
      return [notif, ...prev].slice(0, 15);
    });

    toast(notif.message, { icon: "🔔" });
  });

  const unread = notifications.filter((n) => !n.read).length;

  const handleNotificationClick = async (notification) => {
    try {
      await NotificationService.markRead(notification.id);

      // Update UI immediately
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notification.id
            ? { ...n, read: true }
            : n
        )
      );

      // Open related issue
      if (notification.issueId) {
        onOpenIssue?.({ id: notification.issueId });
      }
    } catch (err) {
      console.error("Failed to mark notification as read", err);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative"
      >
        🔔
        {unread > 0 && (
          <span className="ml-1 text-sm font-bold text-red-500">
            ({unread})
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded p-2 max-h-96 overflow-y-auto z-50">
          {notifications.length === 0 ? (
            <div className="p-2 text-gray-500 text-sm">
              No notifications
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`p-2 border-b cursor-pointer hover:bg-gray-50 transition ${
                  !n.read ? "bg-gray-100 font-medium" : ""
                }`}
                onClick={() => handleNotificationClick(n)}
              >
                {n.message}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}