import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, token } = useAuth();

  // Wait until user is loaded
  if (!token || !user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>User ID: {user.userId}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
