import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Menu() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();        // clears state
    navigate("/");   // redirect to login/home page
  };

  return (
    <nav className="w-full bg-white shadow px-6 py-4 flex justify-end">
      <ul className="flex space-x-6">

        {/* Home / Dashboard Link */}
        <li>
          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Home
          </Link>
        </li>

        {/* Profile Link */}
        <li>
          <Link
            to="/profile"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Profile
          </Link>
        </li>

        {/* Logout Button */}
        <li>
          <button
            onClick={handleLogout}
            className="text-red-600 hover:text-red-800 font-medium"
          >
            Logout
          </button>
        </li>

      </ul>
    </nav>
  );
}
