import { useState } from "react";
import Modal from "../components/Modal";
import RegistrationForm from "../components/forms/RegistrationForm";
import LoginForm from "../components/forms/LoginForm";
import ForgotPasswordForm from "../components/forms/ForgotPasswordForm";
import ChangePasswordForm from "../components/forms/ChangePasswordForm"; // optional
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [modalType, setModalType] = useState(null);
  const { isLoggedIn } = useAuth(); // if you track login state

  const openModal = (type) => setModalType(type);
  const closeModal = () => setModalType(null);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-8">Welcome to Project Management</h1>

      <div className="flex space-x-4">
        {/* Register */}
        <button
          onClick={() => openModal("register")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          Register
        </button>

        {/* Login */}
        <button
          onClick={() => openModal("login")}
          className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Login
        </button>

        {/* Change Password (only show when logged in) */}
        {isLoggedIn && (
          <button
            onClick={() => openModal("changePassword")}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
          >
            Change Password
          </button>
        )}
      </div>

      {/* Modal */}
      <Modal isOpen={!!modalType} onClose={closeModal}>
        {modalType === "register" && (
          <RegistrationForm onSuccess={closeModal} />
        )}

        {modalType === "login" && (
          <LoginForm
            onSuccess={closeModal}
            onOpen={openModal}    // allows "Forgot password?"
          />
        )}

        {modalType === "forgotPassword" && (
          <ForgotPasswordForm onSuccess={closeModal} />
        )}

        {modalType === "changePassword" && (
          <ChangePasswordForm onSuccess={closeModal} />
        )}
      </Modal>
    </div>
  );
}
