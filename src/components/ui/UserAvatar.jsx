export default function UserAvatar({ user, size = 28, showName = false }) {

  const getInitials = (name) => {
    if (!name) return "?";

    const parts = name.split(" ");

    if (parts.length === 1) {
      return parts[0].substring(0, 3).toUpperCase();
    }

    return (
      parts[0][0] + parts[1][0]
    ).toUpperCase();
  };

  return (
    <div className="flex items-center gap-2">

      <div
        className="rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold"
        style={{
          width: size,
          height: size,
          fontSize: size * 0.4
        }}
      >
        {user ? getInitials(user.name) : "?"}
      </div>

      {showName && (
        <span className="text-xs text-gray-600">
          {user ? user.name : "Unassigned"}
        </span>
      )}

    </div>
  );
}