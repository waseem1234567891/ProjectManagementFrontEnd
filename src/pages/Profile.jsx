import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import UserService from "../services/UserService";

export default function Profile() {
  const { token } = useAuth();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  // Fetch user profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileData = await UserService.getUserProfile(token);
        setUser(profileData);

        setFormData({
          firstName: profileData.firstName,
          lastName: profileData.lastName,
          email: profileData.email,
        });
      } catch (e) {
        console.error("Failed to load profile:", e);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      const updatedProfile = await UserService.updateUserProfile(formData, token);
      alert("Profile updated successfully!");
      setUser(updatedProfile); // update local state
      setIsEditing(false);
    } catch (e) {
      console.error("Failed to update profile:", e);
      alert("Unable to update profile");
    }
  };

  const handleResetPassword = async () => {
    try {
      await UserService.sendPasswordResetEmail(formData.email);
      alert("Password reset email sent!");
    } catch (e) {
      console.error("Failed to send reset email:", e);
      alert("Unable to send reset email");
    }
  };

  if (!user) return <p>Loading profile...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow rounded-xl">
      <h1 className="text-2xl font-semibold mb-6">My Profile</h1>

      <div className="flex items-center mb-6 space-x-4">
        <img
          src="https://i.pravatar.cc/100"
          alt="Profile"
          className="w-20 h-20 rounded-full shadow"
        />
        <button className="bg-gray-100 px-3 py-1 rounded text-sm">
          Change Photo
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-gray-600">First Name</label>
          <input
            name="firstName"
            disabled={!isEditing}
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full p-2 mt-1 border rounded ${
              !isEditing && "bg-gray-100"
            }`}
          />
        </div>

        <div>
          <label className="text-gray-600">Last Name</label>
          <input
            name="lastName"
            disabled={!isEditing}
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full p-2 mt-1 border rounded ${
              !isEditing && "bg-gray-100"
            }`}
          />
        </div>

        <div>
          <label className="text-gray-600">Email</label>
          <input
            name="email"
            disabled
            value={formData.email}
            className="w-full p-2 mt-1 border bg-gray-100 rounded"
          />
        </div>

        <div>
          <label className="text-gray-600">Role</label>
          <input
            disabled
            value={user.role}
            className="w-full p-2 mt-1 border bg-gray-100 rounded"
          />
        </div>
      </div>

      <div className="flex justify-between mt-6">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Edit Profile
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save Changes
          </button>
        )}

        <button
          onClick={handleResetPassword}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
        >
          Change Password
        </button>
      </div>
    </div>
  );
}
